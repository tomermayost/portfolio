# Tomer Mayost — Freelance Portfolio

Bilingual (**English LTR default** + **Hebrew RTL**) portfolio for small-business clients, built with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**.

- **Landing page** (`/he`, `/en`): services, work, testimonial, process, about, contact.
- **7 project pages** (`/he/projects/[slug]`, `/en/projects/[slug]`).
- Old `/freelance` and `/employers` URLs redirect to the landing page.

## Local Development (Windows PowerShell)

```powershell
npm.cmd install
npm.cmd run dev
```

## Verification & Quality Gates

```powershell
# Content + asset integrity validation (configurable LOG_LEVEL=debug|info|warn|error)
npx.cmd tsx scripts/validate-content.ts --check-assets

# TypeScript & Astro typecheck
npm.cmd run typecheck

# Unit tests + V8 coverage (>=85% threshold on src/lib/**, report in tmp/coverage)
npm.cmd run test:coverage

# Impeccable deterministic design & anti-pattern verification (report in tmp/impeccable)
npm.cmd run verify:design

# Production static build
npm.cmd run build

# Playwright E2E integration tests (desktop + mobile, HE RTL + EN LTR, report in tmp/playwright-report)
npm.cmd run test:e2e
```

## Deployment

- **GitHub Pages:** Ready via `.github/workflows/deploy-pages.yml` (`ASTRO_BASE=/portfolio/`). Enable Pages in repository Settings → Pages → Source: **GitHub Actions**.
- **Cloudflare Pages / Custom Domain:** Connect the repo with build command `npm run build` and output directory `dist` (uses default `ASTRO_BASE=/`).
