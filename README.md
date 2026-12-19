# Sahil Otari | Portfolio

Personal portfolio website built with React and Vite, deployed to GitHub Pages.

Live site: https://sahilotari.github.io/sahil-portfolio/

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Customising

- `src/data/profile.js`: name, title, about text, skills and contact links
- `src/data/resume.js`: experience, education, coding profiles, achievements and responsibilities
- `src/data/projects.js`: the project cards
- `src/components/`: page sections
- `src/index.css`: all styling and colour variables

In `projects.js`, projects with an `art` value get a large illustrated card. The drawings are in `src/components/ProjectArt.jsx`.

The approved design and its specification are in `design/`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

One-time setup: in the GitHub repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.

`vite.config.js` sets `base: '/sahil-portfolio/'`. If you rename the repo, update that value to match.
