# Environment Setup Guide

Never commit `.env` files containing real credentials, secrets, or API keys. Use `.env.example` as your template.

## Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and configure:

| Variable | Description | Example |
|---|---|---|
| `NODE_ENV` | Runtime environment (`development` or `production`) | `development` |
| `PORT` | Express HTTP port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/wevaxio` |
| `MONGO_MEMORY_FALLBACK` | Enable in-memory MongoDB when local DB is unavailable | `true` (dev) / `false` (prod) |
| `JWT_SECRET` | Random 64-character hex secret for signing JWTs | `<generate-random-hex>` |
| `JWT_EXPIRES_IN` | Token expiration duration | `7d` |
| `CORS_ORIGIN` | Comma-separated allowed frontend origins | `http://localhost:5173` |
| `SITE_URL` | Canonical public website URL (used for sitemap/SEO) | `https://wevaxio.com` |
| `ADMIN_EMAIL` | Seeded admin login email | `admin@example.com` |
| `ADMIN_PASSWORD` | Seeded admin password (change before production) | `<strong-password>` |
| `ADMIN_NAME` | Seeded admin display name | `WEVAXIO Admin` |
| `UPLOAD_MAX_SIZE_MB` | Max file upload size in MB | `5` |
| `NOTIFY_EMAIL` | Destination email for lead/enquiry alerts | `hello@example.com` |
| `SMTP_HOST` | Outgoing SMTP server hostname | `smtp.example.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | SMTP username | `<smtp-user>` |
| `SMTP_PASS` | SMTP password / app password | `<smtp-password>` |

## Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env` and configure:

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000` |
| `VITE_SITE_URL` | Canonical public frontend URL | `http://localhost:5173` |

## Deployment Checklist
1. Set `NODE_ENV=production` and `MONGO_MEMORY_FALLBACK=false`.
2. Provide a strong, unique `JWT_SECRET` and production `MONGO_URI`.
3. Restrict `CORS_ORIGIN` to your production domain(s).
4. Run `npm run typecheck && npm run build` in `frontend/`.
5. Create the backend service from [`render.yaml`](./render.yaml) using Render Blueprints. Set the prompted `MONGO_URI`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` values in Render; keep them private.
6. Deploy the frontend from `frontend/` to Vercel. Its `/api/*` rewrite proxies requests to the Render service, so leave `VITE_API_URL` unset in Vercel. If the Render service name changes, update the destination in `frontend/vercel.json` to match its `onrender.com` URL.
7. Deploy the Render API before deploying the Vercel rewrite. The free Render plan may sleep when idle, so the first request can take longer while it wakes.

