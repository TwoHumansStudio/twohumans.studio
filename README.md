# TwoHumans Studio · 两只人类工作室

[Homepage](https://twohumans.studio/) · [Release history](https://github.com/TwoHumansStudio/twohumans.studio/actions/workflows/release.yml)

The homepage is static HTML, CSS and JavaScript. Chinese browsers see Chinese first. The language switch remembers a visitor’s choice. Images, fonts and video require no third-party hosts.

## Local preview

Run these commands from a Git checkout with Node.js 24 and Python 3.

```sh
node --check app.js
node scripts/build.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory .vercel/output/static
```

Open http://127.0.0.1:4173/ and check both languages, the game links and media controls. Run the build again after edits. For quick edits, serve the checkout root locally instead.

## Publishing

Push to `main` or run **Release homepage** on that branch. Markdown-only pushes skip deployment. GitHub Actions validates the page and publishes a prebuilt Vercel output with inline CSS and JS, content-hashed assets and headers from `vercel.json`. It checks the live HTML revision against the commit. Revert the relevant commit on `main` to roll back.

Vercel’s automatic Git deployments are disabled. The Vercel CLI OIDC policy `twohumans-production` trusts this repository’s `.github/workflows/release.yml` on `main` for pushes and manual runs only. Keep the repository variables `VERCEL_PROJECT_ID` and `VERCEL_ORG_ID` in sync with the project. No long-lived deployment token is required.

The canonical hostname is `twohumans.studio`. Keep the apex and `www` records DNS-only, using the values shown in Vercel’s project domain settings. Vercel redirects `www` to the apex.
