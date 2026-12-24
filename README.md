# Tovi Health

Website for Tovi Health, a family doctor practice with two clinics in Portland, Oregon, built from the Tovi Health Figma design. It is a concept, not a real clinic.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger + SplitText) · Lenis smooth scroll · Nucleo icons

## Motion

- Everything moves at the pace of a slow breath: headings surface line by line, live dots breathe with a soft ring
- A heartbeat line travels across the three visit steps, and each number takes a breath as it passes
- The services list swaps its sticky photo through a circle that opens from the centre, on hover or when a row opens
- Parallax speeds are taken from the Figma layer names, with `data-parallax-img` and `data-parallax`
- A three-breath pause exercise on the first visit page and the 404 page
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/services` · `/services/:slug` · `/doctors` · `/doctors/:slug` · `/prices` · `/insurance` · `/locations` · `/locations/:slug` · `/first-visit` · `/telehealth` · `/about` · `/guides` · `/guides/:slug` · `/careers` · `/faq` · `/contact` · `/patient-portal` · `/book` · `/privacy` · `/hipaa` · `/accessibility`

Every page is pre-rendered to static HTML. The booking and contact forms are demos: they check entries in the browser and send nothing. Openings and clinic hours are worked out in the browser, in Portland time.

## Scripts

```bash
npm install
npm run dev              # http://localhost:5173
npm run build
npm run optimize:images  # PNG exports in src/assets/img to WebP
```

## License

MIT © 2026 Seeam Ahmod
