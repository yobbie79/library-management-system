import { IsEnum } from 'class-validator';
import { BorrowStatus } from '../../generated/prisma/client';

export class UpdateBorrowRequestStatusDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;
}