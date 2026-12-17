# Portfolio

Personal website of Yokisha Poudel: research on medical images, projects and experience.

Live at https://yokisha-poudel.vercel.app

## Built with

React, TypeScript, Vite, Tailwind CSS, Motion and Radix UI.

## Run it

```bash
npm install
npm run dev
```

`npm run lint` checks the code and `npm run build` creates the production files in `dist/`.

## Where things are

| Path | Content |
|---|---|
| `src/data/content.ts` | links, projects, experience and skills |
| `src/data/results.ts` | numbers shown in the charts |
| `src/data/scan.json` | outlines drawn over the retinal scan |
| `src/components/` | page sections and figures |

## Sources

- Retinal scans, annotations and model outputs: [OCT segmentation report](https://github.com/Yokisha/oct-retinal-segmentation-report). Outline marks on the first scan were removed and redrawn as vector shapes, and mask colours were changed to match the site.
- Retinal scores: the [published paper](https://doi.org/10.3126/jhce.v1i1.100223) and the [code repository](https://github.com/Yokisha/oct-segmentation-ynet).
- Tissue results: [tissue-shift-reliability](https://github.com/Yokisha/tissue-shift-reliability).
