# 📚 Library Management System

A full-stack web application designed to simplify library operations by providing an online platform for book discovery, borrowing requests, fine calculation and library space reservations.

The system provides a digital environment where library patrons can explore available books, manage their reading lists, submit borrowing requests and reserve library spaces. Librarians can manage library resources and oversee borrowing and booking activities.

## 1. Project Overview

Traditional library operations often involve manual processes for managing books, tracking borrowing activities and organizing shared library spaces.

The Library Management System aims to improve these processes through a centralized web application that connects patrons and librarians.

The project was developed as a full-stack application using React, NestJS, Prisma and PostgreSQL.

It aligns with **United Nations Sustainable Development Goal 4 (Quality Education)** by supporting access to learning resources and providing a digital platform for library services.

## 2. Key Features

### Book Catalogue
- Browse the available book collection.
- View individual book details.
- Explore books organized by genre.
- Search and discover reading materials.

### Reading List
- Add books to a personal reading list.
- View selected books.
- Manage books selected for future reading.

### Borrowing Management
- Submit book borrowing requests.
- Manage borrowing request statuses.
- Track borrowing and return information.
- Automatically calculate overdue fines.
- Apply a fine rate of KSh 10 per overdue day.

### Library Space Booking
- View available library spaces.
- Submit space booking requests.
- Check for conflicting bookings.
- Prevent overlapping reservations.

### User Roles
The system defines two user roles:

- **PATRON:** A library user who accesses library resources and services.
- **LIBRARIAN:** A user responsible for administrative library operations.

### Database Management
- Relational PostgreSQL database.
- Database schema managed through Prisma ORM.
- Database migrations.
- Initial database seeding with sample genres, books and library spaces.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend development server and build tool |
| JavaScript | Frontend programming |
| NestJS | Backend application framework |
| TypeScript | Backend programming |
| Prisma ORM | Database access and management |
| PostgreSQL | Relational database |
| Neon | Hosted PostgreSQL database |
| Jest | Unit testing |
| Git | Version control |
| GitHub | Source code hosting |

## 4. System Architecture

The application follows a client-server architecture.

**Frontend – React**

Provides the user interface through which patrons and librarians interact with the system.

**Backend – NestJS**

Handles application logic, API requests, borrowing operations, booking operations and database communication.

**Database – PostgreSQL**

Stores application information, including users, books, genres, borrowing requests and library bookings.

**ORM – Prisma**

Manages database interactions, schema definitions and migrations.

### Application Flow

```text
          USER
           |
           v
     REACT FRONTEND
           |
           | HTTP Requests
           v
      NESTJS BACKEND
           |
           v
       PRISMA ORM
           |
           v
    POSTGRESQL DATABASE
          (NEON)
```

## 5. Database Design

The database uses a relational structure managed through Prisma.

The main entities include:

| Model | Description |
|---|---|
| User | Stores user account information and roles. |
| Genre | Organizes books into categories. |
| Book | Stores book information and genre relationships. |
| BorrowRequest | Records book borrowing requests and their statuses. |
| Space | Stores information about library spaces. |
| Booking | Records library space reservations. |

The database uses relationships to maintain data consistency and reduce unnecessary duplication.

## 6. Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── src/
│   │   ├── prisma/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── borrow-requests/
│   │   ├── bookings/
│   │   ├── spaces/
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── test/
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├