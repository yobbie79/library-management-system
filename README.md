# Library Management System

## Project Overview

The Library Management System is a full-stack web application designed to simplify library operations and improve access to educational resources.

The project supports the United Nations Sustainable Development Goal 4 (Quality Education) by providing a digital platform through which users can explore books and access library services.

The application was developed using React, NestJS, Prisma ORM and PostgreSQL.

## Features

- Browse available books.
- View detailed information about individual books.
- User registration and login.
- Reading list functionality.
- Book borrowing requests.
- Library space booking.
- User roles: Patron and Librarian.
- Relational database management.
- Booking conflict detection.
- Fine calculation for overdue book returns.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- React Router
- CSS

### Backend
- NestJS
- TypeScript
- Node.js
- REST API
- Passport and JWT authentication
- Class Validator

### Database
- PostgreSQL
- Neon PostgreSQL
- Prisma ORM

### Testing and Development
- Jest
- Git
- GitHub
- Visual Studio Code
- Postman

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – Database hosting

## System Architecture

The application follows a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend communicates with the NestJS backend through HTTP requests.
3. The backend processes requests and application logic.
4. Prisma ORM manages communication with the PostgreSQL database.
5. The backend returns responses to the frontend.

```text
User
 |
 v
React Frontend (Vercel)
 |
 | HTTP Requests
 v
NestJS Backend (Render)
 |
 v
Prisma ORM
 |
 v
PostgreSQL Database (Neon)
```

## Database Design

The application uses a relational PostgreSQL database.

The main entities include:

- User
- Book
- Genre
- BorrowRequest
- Space
- Booking

Relationships between these entities help maintain data consistency.

For example:
- A genre can contain multiple books.
- A user can make multiple borrowing requests.
- A user can make multiple space bookings.
- Each booking is associated with a library space.

## Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   ├── src/
│   ├── test/
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   └── postman_collection.json
│
├── README.md
├── DEPLOYMENT.md
├── CONTRIBUTIONS.md
└── .gitignore
```

## Running the Project Locally

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- PostgreSQL database access

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd library-management-system
```

### 2. Configure the backend

```bash
cd api
npm install
```

Create an `.env` file inside the `api` directory.

Add your database connection string:

```env
DATABASE_URL="YOUR_POSTGRESQL_CONNECTION_STRING"
```

Configure any additional environment variables required by the authentication implementation.

### 3. Generate Prisma Client and migrate the database

```bash
npx prisma generate
npx prisma migrate deploy
```

To populate the database with sample data:

```bash
npx prisma db seed
```

### 4. Start the backend

```bash
npm run start:dev
```

The backend runs on:

```text
http://localhost:3000
```

### 5. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside `client`.

Add:

```env
VITE_API_URL=http://localhost:3000
```

### 6. Start the frontend

```bash
npm run dev
```

Vite will provide the local frontend address, usually:

```text
http://localhost:5173
```

## Live Application

The project has been deployed using separate hosting services.

| Component | Hosting Platform | URL |
|---|---|---|
| Frontend | Vercel | https://library-management-system-relp.vercel.app |
| Backend | Render | https://library-management-system-kngy.onrender.com |
| Database | Neon | PostgreSQL |

Access the live application:

https://library-management-system-relp.vercel.app

Backend API – Books endpoint:

https://library-management-system-kngy.onrender.com/books

## Screenshots

Application screenshots are stored in:

`docs/screenshots/`

The screenshots demonstrate the application's main interface and functionality, including the homepage, book catalogue, book details, authentication pages and library space booking.

## Testing

Jest is used for backend automated testing.

Run unit tests:

```bash
cd api
npm test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## Security

- Database credentials are stored in environment variables.
- Environment files containing secrets are excluded from Git.
- JWT authentication infrastructure is used for authentication.
- Backend request validation is configured using NestJS ValidationPipe.

## Future Improvements

Possible future improvements include:

- Expanded administrative functionality.
- More comprehensive automated end-to-end testing.
- Improved reporting and analytics.
- Additional library management workflows.

## Developer

Developed individually as part of a full-stack software development assignment.

## Disclaimer

This project was developed for educational purposes to demonstrate full-stack application development, database design, API development, testing and deployment.