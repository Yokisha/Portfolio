# Portfolio

Personal website of Yokisha Poudel: about, experience, projects and published research.

Live at https://yokisha-poudel.vercel.app

## Built with

React, TypeScript, Vite, Tailwind CSS, Motion and Radix UI.

## Run it

```bash
npm install
npm run dev
```

`npm run lint` checks the code, `npm test` runs the crisis check and conversation tests, and `npm run build` creates the production files in `dist/`.

## Chatbot

The chat opens from the button in the corner. It picks from replies written in advance, so nothing typed leaves the browser. Messages flagged by the crisis check are answered with helplines. The check is a list of patterns, so it can miss things.

## Security

`vercel.json` sets the security headers, including a content security policy that only allows scripts from this site. A new outside service has to be added to `connect-src` there. The site has no server code, database or login. The contact form key in `Contact.tsx` is public by design.

## Getting around

Press Ctrl or Cmd + K for the command palette. Each project has its own link, such as `/#project-pagefinder`.

## Where things are

| Path | Content |
|---|---|
| `src/data/content.ts` | links, about text, projects, timeline and skills |
| `src/data/results.ts` | numbers shown in the charts |
| `public/Yokisha-Poudel-Resume.pdf` | résumé for the website, without a phone number |
| `src/lib/safety.ts` | crisis check that runs before any chat reply |
| `src/lib/companion.ts` | chooses the prepared chat replies |
| `src/lib/search.ts` | the BM25 search behind "Ask my portfolio" |
| `src/components/` | page sections, project pictures and figures |
| `404.html` | page shown for unknown addresses |

## Sources

- Retinal scans, annotations and model outputs: [OCT segmentation report](https://github.com/Yokisha/oct-retinal-segmentation-report). Mask colours were changed to match the site.
- Retinal scores: the [published paper](https://doi.org/10.3126/jhce.v1i1.100223) and the [code repository](https://github.com/Yokisha/oct-segmentation-ynet).
- Tissue results: [tissue-shift-reliability](https://github.com/Yokisha/tissue-shift-reliability).
- Student chart: cross-validation recall from [student-performance-fairness](https://github.com/Yokisha/student-performance-fairness).
- Screenshots: taken from the projects themselves with sample data. OvaRhythm was run without its sign-in service.
- Photos: my own.
