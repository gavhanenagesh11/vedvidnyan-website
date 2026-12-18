# Vagish Ved Vidnyan Organisation

Static informational website for Vagish Ved Vidnyan Organisation, built with React 18, TypeScript, and Vite.

## Local development

```bash
npm ci
npm run dev
```

## Production builds

```bash
npm run build
npm run preview
```

`npm run build` creates a root-based production site and static entry pages for each section, suitable for local preview and the custom domain.

For the repository GitHub Pages URL (`gavhanenagesh11.github.io/vedvidnyan-website/`), run:

```bash
npm run build:github-pages
```

The GitHub Actions workflow builds and deploys this variant on pushes to `main`. GitHub repository settings must use **Settings → Pages → Build and deployment → GitHub Actions**.

For `vedvidnyan.co.in`, use `npm run build:custom-domain`, configure the domain in GitHub Pages, and add the DNS records GitHub specifies at the registrar. This repository does not change DNS.

The enquiry form submits to FormSubmit. Confirm the recipient address and activate FormSubmit's email verification before launch.
