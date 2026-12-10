# Portfolio

Personal portfolio site, built with Astro, to be published on GitHub Pages at https://miraccanince.github.io.

## Run locally

Requires Node.js.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

| Path | Holds |
|---|---|
| `src/pages/index.astro` | Home page: positioning text, links, list of case studies |
| `src/pages/about.astro` | About page |
| `src/content/work/*.md` | One case study per file; front matter: title, summary, context, stack, order, links |
| `src/pages/work/[slug].astro` | Shared case study template |
| `src/layouts/Base.astro` | Header, footer, page metadata |
| `src/styles/global.css` | All styles, light and dark |

## Case study outline

Three sections in every case study, readable for HR and for technical managers:

- **Why:** the business problem and why it matters.
- **How:** the approach, a diagram and the key technical choices.
- **What:** the outcome, measured where possible.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
