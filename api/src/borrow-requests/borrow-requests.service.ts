import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';
import { calculateFine } from './fine-calculator';

const FINE_RATE_PER_DAY = 10;
const BORROWING_PERIOD_DAYS = 14;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const bookIds = [...new Set(dto.bookIds)];

    const books = await this.prisma.book.findMany({
      where: {
        id: {
          in: bookIds,
        },
      },
    });

    if (books.length !== bookIds.length) {
      throw new NotFoundException(
        'One or more requested books could not be found',
      );
    }

    const requestedAt = new Date();

    const dueDate = new Date(requestedAt);
    dueDate.setDate(dueDate.getDate() + BORROWING_PERIOD_DAYS);

    const requests = await Promise.all(
      bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            dueDate,
          },
          include: {
            book: true,
          },
        }),
      ),
    );

    return {
      message: 'Borrow requests submitted successfully',
      requests,
    };
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestedAt: 'desc',
      },
    });
  }

  async updateStatus(
    id: number,
    dto: UpdateBorrowRequestStatusDto,
  ) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!borrowRequest) {
      throw new NotFoundException('Borrow request not found');
    }

    if (
      borrowRequest.status === 'RETURNED' ||
      borrowRequest.status === 'REJECTED'
    ) {
      throw new BadRequestException(
        'This borrow request can no longer be updated',
      );
    }

    if (
      dto.status === 'RETURNED' &&
      borrowRequest.status !== 'APPROVED'
    ) {
      throw new BadRequestException(
        'Only approved borrow requests can be marked as returned',
      );
    }

    let returnedAt: Date | undefined;
    let fineAmount: number | undefined;

    if (dto.status === 'RETURNED') {
      returnedAt = new Date();

      fineAmount = calculateFine(
        borrowRequest.dueDate,
        returnedAt,
        FINE_RATE_PER_DAY,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(returnedAt && {
          returnedAt,
          fineAmount,
        }),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
    });
  }
}