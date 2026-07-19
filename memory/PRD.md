# Wevaxio — Product Requirements Document

## Problem statement
A premium, responsive, Awwwards-quality business website for **Wevaxio**, a full-service digital and creative agency in Bhubaneswar, Odisha (Est. 2019). Lead generation happens exclusively through WhatsApp and phone calls — no forms, no auth, no database, no map.

- Phone / WhatsApp: +91 7065757279
- Address: Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar, Odisha 751001
- Colors: bright orange/red gradient + deep charcoal typography + clean white background
- The "X" in "Wevaxio" is the signature visual element

## Architecture
- **Frontend only** (React 19 + CRA + Tailwind + shadcn/ui). Backend kept minimal (default template).
- **Smooth momentum scrolling** via `lenis` (LenisProvider at root).
- **Motion** via `framer-motion` (masked line-by-line hero reveal, section fade-ups, layout parallax, marquee).
- **SEO**: title, meta description, OG tags, JSON-LD (ProfessionalService), favicon.svg.
- **No backend integrations** — server.py untouched (still template).

## User persona
- Small/mid business owner in India (or worldwide) looking for a digital & creative studio partner.
- Wants a fast, credible signal of quality and easy 1-click contact via WhatsApp/phone.

## Core requirements (static)
- Single-page marketing site with anchor sections + 3 legal pages (Privacy, Terms, Refund).
- Sticky header with Home/About/Services/Portfolio/Process/Why Us/FAQ/Contact + phone icon + WhatsApp CTA.
- Sections: Hero, Marquee, About (numbered manifesto), Services (12 cards), Portfolio (filterable), Process (5 steps), Why Us, Industries, Testimonials, FAQ, CTA Banner, Contact, Footer.
- Every service card + hero + CTA + contact opens WhatsApp with pre-filled message.
- Floating WhatsApp button with pulse animation, always visible.
- Fully responsive; mobile hamburger + WhatsApp button always visible.

## What's implemented (December 2025)
- ✅ Header (sticky + glassmorphism + mobile menu)
- ✅ Kinetic hero with masked line-by-line reveal + parallax composition (business card / laptop / phone)
- ✅ Editorial marquee (slow drift with "×")
- ✅ Numbered manifesto About section (Strategy / Identity / Product / Growth)
- ✅ 12 service cards, each with pre-filled WhatsApp CTA
- ✅ Filterable portfolio bento grid with abstract gradient placeholder projects (Kavya, Nirvaana, Tarun Motors, Rasa Ferment, Prayog Learn, Utsav Studio, Odiya Bites, Meridian Legal, Voltron Fit)
- ✅ Process (dark mode) with 5 steps
- ✅ Why Us (8 pill cards) + Industries (12 pills)
- ✅ Testimonials grid (6 fictional testimonials)
- ✅ FAQ accordion with sticky heading (10 questions using shadcn accordion)
- ✅ Full-width orange gradient CTA banner
- ✅ Contact section (no form, just WhatsApp/Call/Address cards)
- ✅ Footer with giant fading wordmark + social placeholders + legal links
- ✅ Floating WhatsApp button with pulse
- ✅ Privacy / Terms / Refund pages (Indian legal appropriate, ProfessionalService, est. 2019)
- ✅ Lenis smooth scroll + framer-motion reveals throughout
- ✅ SEO: title, meta description, OG, Twitter, JSON-LD, favicon.svg

## Prioritized backlog
### P1
- Add case-study detail modal or dedicated case pages
- Replace fictional testimonials with real ones as they arrive
- Real portfolio imagery once client work is greenlit
- Add opengraph.png (currently uses the logo webp)

### P2
- Blog / insights section
- Multi-language (Odia / Hindi)
- Dark mode toggle
- Analytics dashboard for site owner
