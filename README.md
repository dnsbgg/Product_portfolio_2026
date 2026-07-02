# Portfolio 2026

Personal portfolio site. Vite + React (JavaScript), React Router, plain CSS with
design tokens. Structural scaffold only — visual polish and animation are added
separately.

## Commands

```bash
npm install      # install dependencies
npm run dev       # start local dev server
npm run build     # production build to /dist
npm run preview   # preview the production build locally
```

## Adding a case study

All case study content lives in [`src/data/caseStudies.js`](src/data/caseStudies.js) —
nothing is hardcoded in components. To add a new project:

1. Drop images into `src/assets/work/<slug>/` and import them at the top of
   `caseStudies.js`.
2. Add a new object to the `caseStudies` array with a unique `slug`, `title`,
   `subtitle`, `accentColor`, `coverImage`, `meta`, and an ordered `sections`
   array built from the supported block types (`heading`, `paragraph`, `list`,
   `image`, `quote`, `stats`).
3. That's it — `/work/<slug>` will render automatically via the shared
   `CaseStudyPage` template, and the card will appear on the home page grid.

## Structure

```
src/
  assets/work/<slug>/   images per case study
  components/           Layout, Nav, Footer, CaseStudyCard, HeroVisual, block renderers
  data/caseStudies.js    all case study content
  pages/                 Home, CaseStudy, About, NotFound
  styles/                tokens.css (design tokens) + global.css (base styles)
```

## Fonts

Arvo (700, display/headings) and Mulish (400/500, body) via Fontsource, imported
in `src/styles/global.css`.

## To do before launch

- Replace placeholder name, bio, and case study copy.
- Replace placeholder email, LinkedIn, and GitHub URLs in `Footer.jsx` and `About.jsx`.
- Drop a real `cv.pdf` into `public/`.
- Replace `public/favicon.svg` and the Open Graph image referenced in `index.html`.
