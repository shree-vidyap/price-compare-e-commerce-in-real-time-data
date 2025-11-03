# Product Price Comparison Website

Desktop-focused app to compare product prices and details from major Indian e-commerce sites (mock integrations): Amazon, Flipkart, Croma, Reliance Digital, Tata Cliq, and Snapdeal.

## Stack

- Frontend: React + Vite + TailwindCSS + Axios + React Router
- Backend: Node.js + Express + MongoDB (Mongoose) + JWT + Nodemailer
- Caching: In-memory (can swap with Redis)

## Quick Start

Backend:

```bash
cd backend
cp .env.example .env  # or create using values below
npm install
npm start
```

Frontend:

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:5173`.

## Environment variables

Create `backend/.env` with:

```
PORT=4000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=change_me
MONGO_URI=mongodb://127.0.0.1:27017/price-comparison
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
MAIL_FROM="Price Compare <no-reply@yourdomain.com>"
# Optional realtime provider
SERPAPI_KEY=
```

If SMTP is not configured, emails log to the console.

## Features

- Central search with auto-suggestions
- Compare across 4–6 providers (realtime via SerpAPI Google Shopping when `SERPAPI_KEY` is set; otherwise mocked)
- Email OTP auth via Nodemailer (password optional)
- Save comparisons, dashboard to manage, public share links
- JWT sessions, server-side caching, desktop-only UI, dark mode

## Scripts

- Backend: `npm start` runs Express on port 4000
- Frontend: `npm start` runs Vite dev server on port 5173


