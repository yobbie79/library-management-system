import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    if (
      Number.isNaN(startTime.getTime()) ||
      Number.isNaN(endTime.getTime()) ||
      endTime <= startTime
    ) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: {
        id: dto.spaceId,
      },
    });

    if (!space) {
      throw new NotFoundException('Library space not found');
    }

    const conflictingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          status: {
            not: 'CANCELLED',
          },
          startTime: {
            lt: endTime,
          },
          endTime: {
            gt: startTime,
          },
        },
      });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked during the requested time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        startTime,
        endTime,
      },
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        startTime: 'asc',
      },
    });
  }

  async findSpaces() {
    return this.prisma.space.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }
}