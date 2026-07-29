<div align="center">
  <br />
  <img src="frontend/public/logo.png" alt="SiorLink Logo" width="100" />
  <h1>🚀 SiorLink</h1>
  <p><strong>A blazingly fast, modern, full-stack URL shortener.</strong></p>
  
  <p>
    <a href="https://sior-link.vercel.app"><b>View Live Demo</b></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
    <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  </p>
</div>

<br />

SiorLink is an enterprise-grade URL shortener built for speed, security, and aesthetics. It features a modern dark/light UI, comprehensive analytics, QR code generation, and robust JWT authentication.

## ✨ Features

- ⚡ **Blazing Fast Redirects**: Engineered for near-instant redirection.
- 🎨 **Modern Aesthetics**: A stunning, responsive UI built with Tailwind CSS.
- 📊 **Detailed Analytics**: Track click counts and monitor your link traffic on a sleek dashboard.
- 📱 **QR Code Generation**: Instantly generate scannable QR codes for your short URLs.
- 🛡️ **Secure Authentication**: Robust JWT-based authentication flow.
- ⚙️ **Advanced Rate Limiting**: Multi-tiered rate limiting to protect against abuse and spam.

---

## 🛠️ Tech Stack

### Frontend (`/frontend`)
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS & Lucide Icons
- **State/Fetching**: Axios, React Hooks
- **Hosting**: Vercel

### Backend (`/backend`)
- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: Passport & JWT
- **Hosting**: Render

---

## 🚀 Getting Started

If you want to run this project on your own machine, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/shubhamchd/SiorLink.git
cd SiorLink
```

### 2. Setup the Backend
```bash
cd backend
npm install
```
- Create a `.env` file in the `backend` folder and add your environment variables (`DATABASE_URL`, `JWT_SECRET`, etc.).
- Push the database schema:
```bash
npx prisma db push
```
- Start the development server:
```bash
npm run start:dev
```

### 3. Setup the Frontend
Open a new terminal window:
```bash
cd frontend
npm install
```
- Create a `.env` file in the `frontend` folder and add:
  `NEXT_PUBLIC_API_URL=http://localhost:5000`
- Start the frontend:
```bash
npm run dev
```

Visit `http://localhost:3000` to view the application!

---

<div align="center">
  <sub>Built with ❤️ by Shubham</sub>
</div>
