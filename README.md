# Evergreen Landscaping

A production-ready, one-page marketing site for a premium residential landscaping company. Built as a fast, accessible, SEO-optimized single-page React application.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tooling and dev server
- **Tailwind CSS v4** — utility-first styling with a custom forest green / warm earth theme
- **React Hook Form** — contact form state and validation
- **React Icons** (`react-icons/fa6`, `react-icons/gi`) — iconography

## Getting Started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and produce a production build in /dist
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Project Structure

```
src/
  components/   Reusable, presentational components (Header, Hero, Services, ContactForm, ...)
  data/         Static content for services, testimonials, stats, gallery, etc.
  types/        Shared TypeScript types
  index.css     Tailwind import + design tokens (colors, fonts, motion)
  App.tsx       Page composition
```

## Page Sections

1. **Hero** — headline, supporting copy, primary/secondary CTAs, trust indicators
2. **Customer Problem** — common homeowner landscaping frustrations
3. **Services** — Lawn Care, Garden Design, Hardscaping, Irrigation, Seasonal Cleanup, Outdoor Lighting
4. **Social Proof** — testimonials, stats, and a before/after gallery
5. **Why Choose Evergreen** — licensed, insured, family-owned, eco-friendly, warranty
6. **Contact** — validated contact form built with React Hook Form

## Contact Form

The form validates all fields client-side (required fields, email format, phone format, minimum message length) and shows a success confirmation on submit. Submissions currently log to `console.log()` — replace the `onSubmit` handler in `src/components/ContactForm.tsx` with a real API call when a backend endpoint is available.

## Accessibility

- Semantic landmarks (`header`, `main`, `footer`, `nav`) and a logical heading hierarchy (single `h1`, sectioned `h2`/`h3`)
- Skip-to-content link, visible focus states, and full keyboard navigation (including the mobile menu)
- Accessible form labels, error messages (`role="alert"`), and `aria-invalid`/`aria-describedby` wiring
- Descriptive `alt` text on all images
- `prefers-reduced-motion` support disables animations and smooth scrolling

## SEO

`index.html` includes a meta title/description, canonical URL, Open Graph and Twitter Card tags, and a `LocalBusiness` JSON-LD schema. Update the placeholder domain (`https://www.evergreenlandscaping.com`) and business details once the site has a real production URL.

## Images

Images are sourced from Unsplash and lazy-loaded via a reusable `LazyImage` component (`loading="lazy"` + a fade-in placeholder). Swap the URLs in `src/data/*.ts` for licensed or brand-specific photography as needed.

## Performance Notes

- Fonts are loaded from Google Fonts with `preconnect` hints and `font-display: swap`
- All below-the-fold and gallery images are lazy-loaded
- No unused JS shipped — component tree is small and dependency-light
