import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-10T00:00:00.000Z');
  const ratePerDay = 10;

  it('should return zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-10T00:00:00.000Z');

    const fine = calculateFine(
      dueDate,
      returnDate,
      ratePerDay,
    );

    expect(fine).toBe(0);
  });

  it('should calculate the fine for a late return', () => {
    const returnDate = new Date('2026-12-13T00:00:00.000Z');

    const fine = calculateFine(
      dueDate,
      returnDate,
      ratePerDay,
    );

    expect(fine).toBe(30);
  });
});