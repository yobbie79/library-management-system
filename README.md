# Library Management System

A backend application for managing a library's book catalog, genres, and users. Built with NestJS, Prisma ORM, and PostgreSQL.

## Technologies Used

- NestJS
- TypeScript
- PostgreSQL (Neon)
- Prisma ORM
- Prisma Client

## Database Schema

The database consists of three main models:

- **User:** Stores library users and their roles.
- **Genre:** Stores book categories.
- **Book:** Stores book information and references its genre.

The Role enum defines two user roles: PATRON and LIBRARIAN.

## Schema Decisions

The Book model references Genre through a foreign key called `genreId` instead of embedding genre information directly into each book record.

This relational approach avoids unnecessary duplication of genre information. For example, instead of storing the genre name repeatedly in every book, we store the genre once in the Genre table and reference it using its ID.

This makes it easier to update genre information, maintain data consistency, and retrieve books belonging to a particular genre through database relationships.

## Database Seeding

The Prisma seed script inserts:

- 4 genres: Fiction, Science, History, and Technology.
- 15 books distributed across the four genres.

## Database Migration

To apply database schema changes:

```bash
npx prisma migrate dev --name init
```

To generate Prisma Client:

```bash
npx prisma generate
```

To seed the database:

```bash
npx prisma db seed
```

## Environment Configuration

Create a `.env` file inside the `api` directory and configure your PostgreSQL connection:

```env
DATABASE_URL="your_postgresql_connection_string"
```

Never commit actual database credentials to version control.