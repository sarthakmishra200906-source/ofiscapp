# ofiscapp

A React, Vite, and Tailwind CSS starter app.

## Local development

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site whenever changes are pushed to `main`. In the repository settings, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

The Vite base path is configured for this project repository in `vite.config.js`.
