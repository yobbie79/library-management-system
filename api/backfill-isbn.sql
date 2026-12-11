UPDATE "Book"
SET "isbn" = 'LEGACY-BOOK-' || "id"
WHERE "isbn" IS NULL;
