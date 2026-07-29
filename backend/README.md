SiorLink

A full-stack URL management platform for creating, customizing, tracking, and sharing short links.

SiorLink is built as a placement-ready SaaS project with a responsive dashboard, dark mode, secure JWT authentication, QR code support, link analytics, and a polished Bitly/Dub.co-inspired interface.

## Features

- Create short URLs with optional custom aliases
- Secure user authentication using JWT
- View and manage all links from one dashboard
- Edit a link’s destination URL
- Delete links securely
- Copy short links with one click
- QR code generation for every short link
- Click tracking and weekly analytics visualization
- Responsive mobile dashboard with a slide-out navigation drawer
- Complete light and dark mode support
- PostgreSQL database with Prisma ORM
- Input validation, global error handling, and protected API routes

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Axios
- Radix UI Dialog
- Lucide React
- Recharts
- React Hot Toast

### Backend

- NestJS 11
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT and Passport
- bcrypt
- class-validator
- QRCode

## Project Structure

```text
siorlink/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── .env.local
│   └── package.json
│
└── backend/
    ├── prisma/
    │   └── schema.prisma
    ├── src/
    │   ├── auth/
    │   ├── url/
    │   ├── prisma/
    │   └── main.ts
    ├── .env
    └── package.json
```

## Prerequisites

- Node.js 20 or later
- npm
- PostgreSQL database

## Environment Variables

### Backend

Create or update `backend/.env`:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/siorlink?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=5000
FRONTEND_URL=http://localhost:3000
```

For production:

```env
FRONTEND_URL=https://your-project.vercel.app
```

For both local and production access:

```env
FRONTEND_URL=http://localhost:3000,https://your-project.vercel.app
```

### Frontend

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production:

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/siorlink.git
cd siorlink
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Add your backend environment variables to `backend/.env`.

Generate Prisma Client:

```bash
npx prisma generate
```

For a new database:

```bash
npx prisma migrate dev --name init
```

Start the backend:

```bash
npm run start:dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

## Backend Scripts

Run inside the `backend` folder:

```bash
npm run start:dev
```

Starts the NestJS server in watch mode.

```bash
npm run build
```

Builds the backend for production.

```bash
npm run start:prod
```

Runs the compiled production backend.

```bash
npm run test
```

Runs unit tests.

```bash
npm run test:e2e
```

Runs end-to-end tests.

```bash
npm run test:cov
```

Generates test coverage.

## Frontend Scripts

Run inside the `frontend` folder:

```bash
npm run dev
```

Starts the Next.js development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build.

```bash
npm run lint
```

Runs ESLint checks.

## API Overview

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| `POST` | `/url/shorten` | Creates a short URL | Yes |
| `GET` | `/url/my` | Fetches the signed-in user’s links | Yes |
| `PUT` | `/url/:id` | Updates a link destination URL | Yes |
| `DELETE` | `/url/:id` | Deletes a link | Yes |
| `GET` | `/url/:shortCode` | Redirects a short URL to its destination | No |

## Database Models

### User

- `id`
- `name`
- `email`
- `password`
- `createdAt`

### Url

- `id`
- `originalUrl`
- `shortCode`
- `customAlias`
- `clicks`
- `lastVisited`
- `createdAt`
- `userId`

## Deployment

### Backend

1. Deploy the `backend` folder to a Node.js hosting provider.
2. Add backend environment variables in the hosting dashboard.
3. Use this build command:

```bash
npm run build
```

4. Use this start command:

```bash
npm run start:prod
```

5. Set `FRONTEND_URL` to your deployed frontend URL.

### Frontend

1. Deploy the `frontend` folder to Vercel or another Next.js hosting provider.
2. Add this environment variable:

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

3. Use this build command:

```bash
npm run build
```

After deployment, update backend `FRONTEND_URL` with your frontend domain.

## Interview Talking Points

- Built a full-stack URL shortener using Next.js, NestJS, PostgreSQL, and Prisma.
- Implemented JWT authentication and protected API routes with Passport guards.
- Designed a responsive SaaS dashboard inspired by modern link-management platforms.
- Added complete dark mode with persistent theme preference using local storage.
- Used Prisma relations and cascading deletes to maintain database integrity.
- Implemented custom aliases, QR code generation, click tracking, and link editing.
- Configured deployment-ready environment variables and CORS restrictions.
- Improved user experience with loading states, toast feedback, validation, and accessible controls.

## Future Improvements

- Real-time analytics from stored click events
- Link expiration dates
- Custom branded domains
- Password-protected links
- Advanced analytics by country, device, browser, and referrer
- CSV export for link data
- Role-based access control
- Team workspaces

## Author

Shubham

## License

This project is currently private and unlicensed.