export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (
    Number.isNaN(dueDate.getTime()) ||
    Number.isNaN(returnDate.getTime())
  ) {
    throw new Error('Invalid date provided');
  }

  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
    throw new Error('Fine rate must be a non-negative number');
  }

  const differenceInMilliseconds =
    returnDate.getTime() - dueDate.getTime();

  // No fine if the book is returned on time or early.
  if (differenceInMilliseconds <= 0) {
    return 0;
  }

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  // Any part of an overdue day counts as one day.
  const overdueDays = Math.ceil(
    differenceInMilliseconds / millisecondsPerDay,
  );

  return overdueDays * ratePerDay;
}