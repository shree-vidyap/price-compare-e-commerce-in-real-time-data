# Price Comparison Backend

Node.js + Express + MongoDB backend for the product price comparison app.

## Quick start

```bash
cd backend
npm install
npm start
```

Server starts at `http://localhost:4000`.

## Environment variables

Create a `.env` file in `backend/` with:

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
# Realtime provider (optional)
SERPAPI_KEY=
```

If SMTP is not set, emails are logged to the console for development.

## API Endpoints

- `GET /health` — health check
- `GET /api/search?q=product` — mock aggregated results from 4–6 providers
  - If `SERPAPI_KEY` is set, uses SerpAPI Google Shopping for realtime data; falls back to mock if not available
- `GET /api/suggestions?q=term` — simple suggestions
- `POST /api/auth/send-otp` — body: `{ email }`
- `POST /api/auth/verify-otp` — body: `{ email, otp, password? }` returns `{ token }`
- `POST /api/auth/login` — body: `{ email, password }` returns `{ token }`
- `POST /api/user/save-comparison` — auth — body: `{ title, query, results }`
- `GET /api/user/get-comparisons` — auth
- `DELETE /api/user/delete-comparison/:id` — auth
- `GET /api/user/share/:shortId` — public shared comparison

Auth is Bearer JWT via `Authorization: Bearer <token>`.


