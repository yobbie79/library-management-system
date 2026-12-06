import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting database seeding...");

  const genres = [
    "Fiction",
    "Science",
    "History",
    "Technology",
  ];

  for (const name of genres) {
    await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const books = [
    { title: "Things Fall Apart", author: "Chinua Achebe", genre: "Fiction" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiction" },
    { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction" },
    { title: "1984", author: "George Orwell", genre: "Fiction" },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fiction" },

    { title: "A Brief History of Time", author: "Stephen Hawking", genre: "Science" },
    { title: "The Selfish Gene", author: "Richard Dawkins", genre: "Science" },
    { title: "Cosmos", author: "Carl Sagan", genre: "Science" },
    { title: "The Origin of Species", author: "Charles Darwin", genre: "Science" },

    { title: "The Diary of a Young Girl", author: "Anne Frank", genre: "History" },
    { title: "Sapiens", author: "Yuval Noah Harari", genre: "History" },
    { title: "Long Walk to Freedom", author: "Nelson Mandela", genre: "History" },

    { title: "Clean Code", author: "Robert C. Martin", genre: "Technology" },
    { title: "The Pragmatic Programmer", author: "Andrew Hunt", genre: "Technology" },
    { title: "Introduction to Algorithms", author: "Thomas H. Cormen", genre: "Technology" },
  ];

  for (const book of books) {
    const genre = await prisma.genre.findUnique({
      where: { name: book.genre },
    });

    if (!genre) {
      throw new Error(`Genre not found: ${book.genre}`);
    }

    await prisma.book.create({
      data: {
        title: book.title,
        author: book.author,
        genreId: genre.id,
      },
    });
  }

  console.log("Database seeding completed successfully!");
  console.log(`Genres: ${genres.length}`);
  console.log(`Books: ${books.length}`);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });