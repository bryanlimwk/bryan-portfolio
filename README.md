# Bryan Lim — personal website

Live: https://bryanlimwork.vercel.app

A plain HTML, CSS and JavaScript site, deployed on Vercel straight from this repository. No build step and no framework.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `projects.html` | Projects |
| `experience.html` | Experience |
| `about.html` | About |
| `shopback-connect.html` | ShopBack Connect case study |
| `sally.html` | SALLY interactive demo (fictional data) |
| `dashboard.html` | TA Dashboard interactive demo (fictional data) |

`/work.html` (the old name for Projects) redirects to `/projects.html` via `vercel.json`.

## Structure

```
assets/
  css/site.css      one stylesheet for the four main pages and the case study
  js/nav.js         phone menu (open, close, Escape)
  img/              photo, project previews, company logos, case study images
  Bryan_Lim_CV.pdf  the CV behind every "Download CV" button
```

`sally.html` and `dashboard.html` are self-contained: each keeps its own styles and script, with a short "site skin" block at the end of the `<head>` that applies the site's font, colours and header. Their demo logic does not depend on `site.css`.

## Design system

The rules live in the "Bryan Lim" design system (colours, type, spacing, components). In short:

- **Colours:** cream `#F7F4EE` background, white `#FFFFFF` panels, ink `#111418`, body `#3C424D`, muted `#5A6170`, deep green `#1E6B52` only for links, buttons and the active page.
- **Type:** Schibsted Grotesk only. Sentence case. No uppercase labels.
- **Layout:** mobile first; breakpoints at 600px (tablet) and 1024px (desktop). Sections use the heading rail (heading left, content right on desktop). Space separates sections, never divider lines.
- **Buttons vs links:** a button for the one main action in a section; a text link with → for "read more".
- **Honesty:** demo data is fictional and labelled; reconstructed visuals are labelled as reconstructions; no invented metrics.

Add new styles to `site.css` as tokens and reusable components, not one-off overrides. Avoid `!important` and fixed heights on content.

## Adding a project

1. Add a preview image to `assets/img/` (real screenshot, about 1200 × 900).
2. Add a `project-feature` block to `projects.html` (copy an existing one).
3. If it should be featured on Home, add a `project-card` to `index.html`.

## Running locally

```
npx http-server -p 3000
```

Then open http://localhost:3000.

## Deploying

Work on a branch; Vercel builds a preview link for every push. Merge to `main` to publish.
