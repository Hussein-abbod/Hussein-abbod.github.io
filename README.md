# Hussein Abbod — portfolio (React)

Built from design C in `../designs/c`.

```
npm install
npm run dev      # http://localhost:5174
npm run build    # static site in dist/, upload anywhere
```

## Where to change things
- Text, links, projects, skills, experience: `src/data/portfolio.ts`
  Texts are written as `t("English", "عربي")`; interface labels are in `src/i18n.tsx`
- Photo: `public/media/hero.webp` (cutout with transparent background)
- Project films: `public/media/video/<project id>.mp4` (H.264) and `<project id>.webp` (poster).
  Set `film: true` on the project; the cards stack in the order of the `projects` list.
- Project details window: `about`, `tech`, and optional extra blocks in `more`
- CV: `public/media/Hussein-Abbod-CV.pdf` (the Download CV button); the Word original is in `../cv/`
- Logo: `src/components/Mark.tsx` and `public/logo.svg` (tab icon)
- Colors, buttons, cards (Souq Al-Arta brand): `src/styles/brand.css`
- Layout and animation: `src/styles/site.css`
