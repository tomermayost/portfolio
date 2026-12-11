# Tomer Mayost — Bilingual Software Engineering Portfolio

Bilingual (**Hebrew RTL default** + **English LTR**) dual-audience software engineering portfolio built with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**, featuring dedicated views for:

- **Freelance / Micro-SaaS Clients** (`/he/freelance`, `/en/freelance`)
- **Employers — Senior Backend & Systems Engineering** (`/he/employers`, `/en/employers`)
- **7 Verified Project Case Studies** (`/he/projects/[slug]`, `/en/projects/[slug]`):
  - `PDF2MuseScore` (Public · Microsoft Store)
  - `AI Smart Router` (Private)
  - `Core Surge` (Private)
  - `HandOverProtocol` (Private)
  - `Factory Incident Tracking` (Private)
  - `StackScore Lab` (Private)
  - `musicxml-instruments` (Public · Open-Source MIT)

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

# Production static build
npm.cmd run build

# Playwright E2E integration tests (desktop + mobile, HE RTL + EN LTR, report in tmp/playwright-report)
npm.cmd run test:e2e

# Export clean printable PDFs into tmp/pdf/
npm.cmd run export:pdf
```

## Deployment

- **GitHub Pages:** Ready via `.github/workflows/deploy-pages.yml` (`ASTRO_BASE=/portfolio/`). Enable Pages in repository Settings → Pages → Source: **GitHub Actions**.
- **Cloudflare Pages / Custom Domain:** Connect the repo with build command `npm run build` and output directory `dist` (uses default `ASTRO_BASE=/`).
