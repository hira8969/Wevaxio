# WEVAXIO Developer Guide

## 1. Changing Colors & Theme Tokens
All visual theme tokens are centralized in two synchronized files:
- **`frontend/src/styles/tokens.css`** — CSS custom properties for `:root` (Light Mode) and `.dark` (Dark Mode).
- **`frontend/src/constants/designTokens.ts`** — TypeScript reference for palette colors, typography, spacing, radii, shadows, and motion timings.
- **`frontend/tailwind.config.ts`** — Maps Tailwind classes (`bg-wvx-canvas`, `text-wvx-text`, `text-wvx-accent`, `border-wvx-border`, etc.) to the CSS variables.

To change an accent or surface color site-wide, update `--wvx-accent`, `--wvx-canvas`, or `--wvx-surface` in `frontend/src/styles/tokens.css`.

## 2. Modifying Website Content
- Dynamic content (products, services, portfolio projects, blog posts, testimonials, pricing, site settings) is stored in MongoDB and editable through the **Admin Console** (`/admin`).
- Fallback/static copy on marketing pages lives in `frontend/src/pages/` (e.g., `HomePage.tsx`, `AboutPage.tsx`, `ProcessPage.tsx`).
- Technology Universe categories and items live in `frontend/src/data/technologyUniverse.ts`.

## 3. Modifying Navigation
- Navigation links are loaded from `SiteContext` (`settings.navLinks`) and rendered by `frontend/src/components/layout/SiteHeader.tsx` and `SiteFooter.tsx`.
- Admins can reorder, rename, or toggle link visibility from `/admin` → **Settings / Website**.
- Default fallback navigation links are defined in `frontend/src/context/SiteContext.tsx`.

## 4. Editing Product Cards
- Reusable card container styles live in `.surface-panel` and `.product-card` inside `frontend/src/index.css`.
- Product card markup is in `frontend/src/pages/ProductsPage.tsx` and `frontend/src/pages/HomePage.tsx`.
- Use `<SurfaceCard>` (`frontend/src/components/cards/SurfaceCard.tsx`) for new card layouts.

## 5. Adding a New Page
1. Create your page component in `frontend/src/pages/YourPage.tsx` and include `<SeoHead />`.
2. Register the route in `frontend/src/App.tsx` wrapped with `withPublicLayout(...)`.
3. Optionally add the route to `SiteContext` nav links and `backend/src/services/seoOutputService.ts` sitemap routes.

## 6. Adding Reusable Components & Hooks
- Place shared UI primitives in `frontend/src/components/common/`, `buttons/`, or `cards/`.
- Place reusable stateful logic in `frontend/src/hooks/` (e.g., `useMediaQuery`, `useScrollThreshold`, `useDebounce`).

## 7. Modifying Animations & 3D Scenes
- Page scroll animations use GSAP `ScrollTrigger` and Framer Motion (`useReducedMotion()` is respected across components).
- Hero 3D sculpture: `frontend/src/components/3d/HeroCanvas3D.tsx`.
- Living Technology Galaxy: `frontend/src/components/universe/LivingTechnologyGalaxyCanvas.tsx` (with 2D SVG fallback in `LightweightConstellationFallback.tsx`).

## 8. Modifying API Integrations
- Frontend API calls go through `frontend/src/lib/api.ts` (also re-exported from `frontend/src/services/apiClient.ts`).
- Backend endpoints follow `routes/ -> validators/ -> controllers/ -> services/ -> models/` inside `backend/src/` (native Node.js ES modules).

