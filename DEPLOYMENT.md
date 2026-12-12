# Deployment Guide

This document explains how the Library Management System was deployed using Render for the backend and Vercel for the frontend.

## 1. Live Application

- **Frontend:** https://library-management-system-relp.vercel.app/
- **Backend:** https://library-management-system-kngy.onrender.com
- **Backend Books Endpoint:** https://library-management-system-kngy.onrender.com/books

## 2. Backend Deployment – Render

The NestJS backend is hosted on Render.

### Configuration

| Setting | Value |
|---|---|
| Platform | Render |
| Root Directory | `api` |
| Build Command | `npm install && npx prisma generate && npm run build` |
| Start Command | `npx prisma migrate deploy && npm run start:prod` |

### Environment Variables

The following environment variables must be configured in the Render dashboard:

- `DATABASE_URL` – Connection string for the hosted PostgreSQL database.
- JWT authentication secret – Use the exact environment variable name configured in the backend source code.

Environment variables and database credentials should not be committed to GitHub.

### Database

The application uses PostgreSQL hosted on Neon. Prisma manages the database schema and migrations.

The deployment command applies existing migrations before starting the production server.

## 3. Frontend Deployment – Vercel

The React frontend is hosted on Vercel.

### Configuration

| Setting | Value |
|---|---|
| Platform | Vercel |
| Root Directory | `client` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### Environment Variable

Configure the following environment variable in the Vercel project settings:

`VITE_API_URL=https://library-management-system-kngy.onrender.com`

This allows the frontend to communicate with the deployed backend.

After changing environment variables, redeploy the frontend so the changes take effect.

## 4. Deployment Verification

After deployment, verify the following:

1. Open the frontend URL and confirm that the application loads.
2. Open the backend `/books` endpoint and confirm that book data is returned.
3. Test the frontend catalogue to confirm that it retrieves books from the backend.
4. Test the application's authentication and other available features.

## 5. Security Considerations

- Do not commit `.env` files or production credentials.
- Keep database connection strings private.
- Use a secure JWT secret in the production environment.
- Configure production environment variables through the hosting platforms.
- Keep database migrations under version control.