# WEVAXIO — Digital Innovation & Software Engineering Platform

WEVAXIO is a full-stack MERN + TypeScript web platform showcasing WEVAXIO's software products, custom engineering services, interactive prototypes, Technology Universe 3D experience, case studies, blog, and CMS-powered admin console.

## Technology Stack

### Frontend
- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** with centralized CSS custom properties (`src/styles/tokens.css` & `src/constants/designTokens.ts`)
- **Three.js / React Three Fiber / Drei** for 3D hero sculpture and The Living Technology Galaxy
- **Framer Motion** + **GSAP** + **Lenis** for motion design and smooth scrolling
- **React Router DOM**, **Axios**, **Sonner**, **Lucide React**, **Simple Icons**

### Backend
- **Node.js** + **Express.js** + **TypeScript**
- **MongoDB** + **Mongoose** (with optional `mongodb-memory-server` fallback for local dev)
- **JWT** authentication + **bcryptjs** password hashing
- **Zod** request validation, **Helmet**, **CORS**, **express-rate-limit**, **Multer**, **Nodemailer**
- **Vitest** + **Supertest** for API testing

## Installation

### Prerequisites
- Node.js 20+
- npm 10+
- MongoDB Atlas or local MongoDB instance (or set `MONGO_MEMORY_FALLBACK=true` in `backend/.env` for local in-memory testing)

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

## Development Setup

1. Configure environment files following [`ENVIRONMENT_SETUP.md`](./ENVIRONMENT_SETUP.md).
2. Seed initial CMS data (optional, when using a fresh database):
   ```bash
   cd backend
   npm run seed
   ```
3. Start the backend API server:
   ```bash
   cd backend
   npm run dev
   ```
4. Start the frontend Vite dev server in another terminal:
   ```bash
   cd frontend
   npm run dev
   ```

## Production Setup

### Backend Start
```bash
cd backend
npm start
```

### Frontend Build & Preview
```bash
cd frontend
npm run typecheck
npm run lint
npm run build
npm run preview
```
