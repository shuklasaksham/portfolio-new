# sakshamshukla.com

My portfolio, and the scripts that produce its images. I'm a product designer. I directed the design, the writing and what each script should do, and built it with Claude Code.

**Live site:** https://www.sakshamshukla.com

## Why the scripts exist

The site has seven case studies. Each one needs a cover for desktop, a different one for phones, and a set of clean product screens. Laying those out by hand means redoing them whenever a headline or number changes.

So the layouts live in code. I edit one entry, run one command, and every version of that cover is rendered again.

## What each script does

| Script | What it produces | Run |
|---|---|---|
| [`covers.mjs`](scripts/covers.mjs) | Case study covers for desktop and phones, from one list of headlines, results and screens | `npm run covers` |
| [`product-screens.mjs`](scripts/product-screens.mjs) | Web-ready product screens from Figma exports, plus a JSON file with sizes and captions | `node scripts/product-screens.mjs` |
| [`post-art.mjs`](scripts/post-art.mjs) | Images for the design posts, in the site's palette | `node scripts/post-art.mjs` |
| [`og-image.mjs`](scripts/og-image.mjs) | The preview image shown when a link is shared | `npm run og-image` |
| [`favicon.mjs`](scripts/favicon.mjs) | Every site icon size from one source | `npm run favicon` |
| [`resume-pdf.mjs`](scripts/resume-pdf.mjs) | A one-page résumé PDF, printed from the site's own résumé page | `npm run resume-pdf` |

To render the covers for one project only:

```bash
npm run covers -- tello
```

## How a cover is made

1. An entry in `covers.mjs` holds the headline, the result and which screens to show.
2. The script turns it into an HTML page, once per size. The phone version has larger text, so it stays readable.
3. Headless Chrome takes a screenshot of each page.
4. The screenshots are saved as compressed WebP files that the site uses directly.

## Run it locally

You need Node 22, and Chrome or Edge for the image scripts.

```bash
npm install
npm run dev
```

`npm run build` creates the production site, with every page rendered to HTML ahead of time.

The original Figma exports used by `product-screens.mjs` aren't in this repo, so that script won't run from a fresh copy. The finished screens are in `public/img/p`.

## Built with

React, TypeScript, Vite, sharp and headless Chrome.

The case studies, product screens and brand names shown here belong to their owners. Please don't reuse them.
