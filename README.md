# VÉYRA — Brand Identity & Packaging Case Study

A self-initiated sports nutrition brand concept presented as a responsive portfolio case study.

**Stack:** React 18, Vite, CSS Modules, Lucide React.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  main.jsx                 App entry point and font imports
  App.jsx                  Ordered page sections
  data/content.js          Editable case-study copy and navigation data
  styles/global.css        Global design tokens and base styles
  hooks/useReveal.js       Scroll-reveal observer hook
  components/              Page sections and reusable components
  assets/images/           Project photography and mockups
  assets/logo/             Dark and light tagline-free logo SVGs
public/                    Favicon and public assets
```

## Design system

- Black: `#050505`
- White: `#FFFFFF`
- VÉYRA cyan: `#14cdfa`
- Display: Bebas Neue
- Headings and labels: Oxanium
- Body: Inter

## Before publishing

- Verify the contact email in `src/data/content.js`.
- Replace the social-link placeholders in `src/data/content.js` with real destinations when available.
- Test the production build and review the page at desktop, tablet and mobile widths.
