# Vantage Point Digital

The marketing website for Vantage Point Digital, a Nairobi-based web design and digital marketing agency. The site is a React single-page application with a Sanity-powered journal, an interactive services and pricing page, and a contact form with WhatsApp fallback.

## Tech stack

- React 19 and React Router 7
- Vite 6 and Tailwind CSS 3
- Framer Motion for scroll reveals, parallax, and interface motion
- Lenis 1.3 for desktop smooth scrolling (`lenis/react`); touch scrolling stays native
- Sanity for blog posts, authors, and categories
- Vercel serverless function and Nodemailer for contact email

## Run locally

```bash
npm install
npm run dev
```

The main site runs on Vite's local development URL. The Sanity Studio is a separate app:

```bash
cd studio
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

The production build runs `vite build`, prerenders pages with ReviJS, and copies static assets. Vercel serves the generated `dist-prerendered` output and routes `/api/*` requests to serverless functions.

## Pages and key files

- `/` — the homepage, assembled in `src/pages/Home.jsx` from the hero, philosophy, work, services, process, pricing, about, testimonials, and contact sections.
- `/blog` and `/blog/:slug` — Sanity-powered article listing and detail pages.
- `/services-pricing` — service catalogue and interactive pricing calculator.
- `src/App.jsx` — routes, shared navigation and footer, smooth-scroll wrapper, and scroll reset on route change.
- `src/components/SmoothScroll.jsx` — Lenis root instance and hash-link scrolling with an 80px sticky-header offset. Lenis is disabled for reduced-motion preferences.
- `src/components/ScrollProgressBar.jsx` — fixed, non-interactive page progress line driven by Lenis progress.
- `src/lib/motionConfig.js` — shared reveal timing, viewport settings, hydration guard, and desktop breakpoint helper.
- `src/lib/sanityClient.js` — public Sanity project and dataset configuration.
- `studio/schemaTypes/` — Sanity post, author, category, and rich-text schemas.
- `api/contact.js` — validates inquiries and sends email through SMTP when configured.
- `src/config/siteConfig.js` — public site URL, availability, and contact numbers.

## Scroll effects and image loading

Homepage reveals use Framer Motion with a one-time viewport trigger, a 40px rise, and a shared eased transition. The hero mockups and work previews have desktop-only scroll parallax. Lenis drives the progress indicator, sticky navigation state, and back-to-top progress ring directly. Effects honor reduced-motion preferences; reveal elements render visibly before client hydration, and touch scrolling remains native. The calculator's internal scroll areas opt out of Lenis with `data-lenis-prevent`.

Below-the-fold content images use native `loading="lazy"` and asynchronous decoding. Hero mockups are loaded eagerly because they appear above the fold.

## Contact email configuration

Set these environment variables in the deployment environment to enable email delivery:

- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_HOST` (optional; defaults to `smtp.gmail.com`)
- `SMTP_PORT` (optional; defaults to `465`)
- `CONTACT_TO_EMAIL` (optional; defaults to `SMTP_USER`)

If SMTP is unavailable or unconfigured, the contact form offers a prefilled WhatsApp message.

## Founder photo

No founder photo is currently present in `public/images/`. To add one, provide `public/images/about-photo.jpg` as a square image at least 600 × 600 pixels; the About component already has a placeholder location and descriptive alt text ready to enable.
