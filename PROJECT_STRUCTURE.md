# WEVAXIO Project Structure

This document explains the directory layout across both `frontend/` and `backend/`.

## Root Directory
- `frontend/` — React + TypeScript + Vite client application
- `backend/` — Express + Node.js (ES Modules) + Mongoose REST API
- `README.md` — Platform overview, installation, and run commands
- `PROJECT_STRUCTURE.md` — Folder and component architecture
- `ENVIRONMENT_SETUP.md` — Environment variables and deployment setup
- `DEVELOPER_GUIDE.md` — Maintenance guide for colors, content, navigation, and features

---

## Frontend (`frontend/src/`)

```text
frontend/src/
├── assets/                 Static imported media assets
├── components/
│   ├── 3d/                 Three.js / R3F hero sculpture (`HeroCanvas3D.tsx`)
│   ├── admin/              Admin dashboard upload & management widgets
│   ├── buttons/            Reusable action button primitives (`ActionButton.tsx`)
│   ├── cards/              Reusable card wrappers (`SurfaceCard.tsx`)
│   ├── common/             Logo, ThemeToggle, CustomCursor, SearchCommandModal, EnquiryForm, SeoHead
│   ├── layout/             `PublicLayout.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `FloatingWhatsApp.tsx`
│   ├── products/           Interactive SaaS, Website, and Mobile prototype labs
│   ├── services/           Service variant interactive visuals
│   └── universe/           WEVAXIO Technology Universe (3D WebGL galaxy, 2D SVG fallback, detail panel)
├── constants/
│   └── designTokens.ts     Centralized TypeScript design token registry
├── context/
│   ├── AuthContext.tsx     Admin authentication state & JWT management
│   ├── SiteContext.tsx     Global CMS settings, navigation links, WhatsApp helpers
│   └── ThemeContext.tsx    Dual-theme state (`dark` / `light`) persisted in localStorage
├── data/
│   └── technologyUniverse.ts  19 categories (A–S) and 160+ technology entries with Simple Icons
├── hooks/
│   ├── useDebounce.ts      Debounced reactive value hook
│   ├── useMediaQuery.ts    Responsive CSS media query hook
│   └── useScrollThreshold.ts  Scroll threshold detection hook for sticky header
├── lib/
│   └── api.ts              Axios client, auth token helpers, error formatting
├── pages/                  Route pages (`HomePage`, `ProductsPage`, `PrototypesPage`, `TechnologyUniversePage`, etc.)
│   └── admin/              Admin login and modular CMS dashboard
├── services/
│   └── apiClient.ts        Service-layer re-export of `@/lib/api`
├── styles/
│   └── tokens.css          Centralized CSS custom properties for light & dark themes
├── types/
│   └── cms.ts              Shared CMS TypeScript interfaces
├── App.tsx                 Router, providers, and lazy route definitions
├── index.css               Tailwind layers, base rules, and component/utility classes
└── main.tsx                React root mount
```

---

## Backend (`backend/src/`)

```text
backend/src/
├── config/                 Database connection, environment & unified configuration
├── controllers/            Route handlers for auth, products, services, leads, orders, settings
├── middleware/             Auth guards, rate limiting, Multer upload, error handling
├── models/                 Mongoose schemas (User, Product, Service, Project, Blog, Lead, Settings, etc.)
├── routes/                 Express route definitions mounted under `/api`
├── seeds/                  Database seeders (`runSeed.ts`)
├── services/               Business logic (SEO sitemap output, email notifications)
├── tests/                  Vitest + Supertest integration tests
├── utils/                  Shared backend helpers
├── validators/             Zod request validation schemas
└── server.ts               Express application bootstrap
```

