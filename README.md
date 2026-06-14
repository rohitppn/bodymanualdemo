# Body Manual

Marketing website for **Body Manual** — movement mechanics for posture and pain.

Built with Next.js (App Router) + Tailwind CSS, exported as a static site and
deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy

Pushing to `main` triggers the GitHub Actions workflow
(`.github/workflows/deploy.yml`), which builds a static export and publishes it
to GitHub Pages. In the repo, set **Settings → Pages → Source: GitHub Actions**.

Live site: `https://rohitppn.github.io/bodymanualdemo/`
