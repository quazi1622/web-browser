# Portable Browser Launchpad

A Next.js front end for planning and documenting a Vercel-hosted or Render-hosted portable browser setup.

## What this app does

- Compares Vercel and Render deployment patterns for a portable browser workflow.
- Recommends using Vercel for the dashboard and Render for a long-running browser runtime.
- Provides starter environment variables and a minimal Render blueprint in the app and as example files.
- Includes a security checklist for responsible cloud-browser operation.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000> to view the launchpad.

## Production build

```bash
npm run build
npm start
```

## Example files

- `.env.example` contains public launchpad values for a Vercel deployment.
- `docs/browser-runtime/render.yaml.example` contains a minimal Render Docker service blueprint for the browser runtime.

## Deployment notes

Vercel is a strong fit for this Next.js front end. A full browser session usually needs a long-running process, so run the browser runtime on Render, a VM, or a managed browser provider, then link to it from the Vercel app.
