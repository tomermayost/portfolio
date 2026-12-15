# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Small- and medium-business owners, founders, and operational decision-makers in Israel (Hebrew RTL) and internationally (English LTR) who need custom business management software, web applications with accounts and billing, system integrations/automations, data migrations, legacy system rescue, or practical AI tooling. They frequently arrive on a mobile phone from a direct WhatsApp, LinkedIn, or email link and evaluate within under a minute whether Tomer is credible, approachable, and technically dependable.
- **Secondary users:** Technical founders, CTOs, and engineering peers evaluating architectural rigor, production reliability, testing discipline, and real shipped products via the interactive architecture views and project case studies.

## Product Purpose

Convert qualified business inquiries into direct first-call conversations (`mailto:tmayost@gmail.com` and LinkedIn) by demonstrating that Tomer Mayost builds business software end-to-end to enterprise high-tech reliability standards — working directly with the client from specification through production launch and ongoing support.

## Positioning

Enterprise backend and cloud engineering discipline (years building high-availability production systems at JFrog, Waycare, Bond, and Mellanox, backed by B.Sc. CS Summa Cum Laude and Practical Electronics Engineering Summa Cum Laude) delivered directly by one accountable engineer to businesses — no agency handoffs, no fragile demo-ware, and transparent fixed-scope specification before full build commitment.

## Operating Context

- Evaluated across desktop monitors (`1280px+`) and mobile phones (`360px–430px`) in both English (`dir="ltr"`, default at `/` and `/en/`) and Hebrew (`dir="rtl"`, `/he/`).
- Deployed as a zero-backend static Astro 5 site on GitHub Pages (`/portfolio/` base support) and custom-domain static hosting (`/`), Printable to A4 PDF (`@media print`) when shared internally by decision-makers.

## Capabilities and Constraints

- **Bilingual parity:** Full structural, semantic, and translation key parity between English (`src/data/i18n/en.ts`) and Hebrew (`src/data/i18n/he.ts`), verified automatically by `scripts/validate-content.ts`.
- **Static performance:** Zero client UI framework runtime; progressive-enhancement inline scripts only, degrading cleanly when JavaScript is disabled or `prefers-reduced-motion: reduce` is active.
- **Repository privacy:** Five client/proprietary projects (`core-surge`, `handover-protocol`, `factory-incident-tracking`, `ai-smart-router`, `stackscore-lab`) must never expose private GitHub repository URLs; only public products (`pdf2musescore`, `musicxml-instruments`) expose repository and store/package links.
- **Engineering quality gates:** TypeScript + Astro strict checks, `>=85%` unit test coverage (`Vitest`), Playwright E2E coverage across desktop and mobile in both locales, and deterministic Impeccable design verification.

## Brand Commitments

- **Identity:** Tomer Mayost / תומר מיוסט (`>_` terminal prompt mark).
- **Voice:** Plainspoken, accountable, and concrete — explaining complex engineering guarantees (automated tests, security, backups, monitoring, maintainable code) in business terms without hype or jargon inflation.

## Evidence on Hand

- **7 real documented projects** (`src/data/projects.ts`) with architecture diagrams (`public/images/diagrams/*`), production/demo screenshots (`public/images/projects/*`), concrete engineering decisions, and measurable outcomes:
  1. `factory-incident-tracking` (Industrial web app)
  2. `handover-protocol` (Bilingual SaaS web app with PDF/OTP signing)
  3. `stackscore-lab` (Scoring & evaluation platform)
  4. `ai-smart-router` (Fault-tolerant Go LLM routing gateway)
  5. `pdf2musescore` (Shipped Microsoft Store desktop application, `9N6NCBWM3BHT`)
  6. `core-surge` (Godot 4.7 systems & automated test suite)
  7. `musicxml-instruments` (Published PyPI package & open-source library)
- **Verified LinkedIn testimonial** from Yoni Davidson and portrait (`public/images/about/tomer.webp`).
- **Absence boundary:** Never invent client logos, unverified revenue numbers, pricing tiers, or additional testimonials.

## Product Principles

1. **Show real engineering, not marketing abstractions:** Lead with actual product windows, architecture layers, and concrete operational guarantees rather than decorative illustrations.
2. **Plain language over buzzwords:** Translate high-tech rigor (tests, backups, monitoring, migrations) into outcomes a business owner immediately values (nothing silently breaks on Friday night; no double data entry).
3. **First-class bilingual craftsmanship:** Hebrew RTL and English LTR must both read, align, and flow as native first-class interfaces — never as a mechanically mirrored afterthought.
4. **Fast, resilient static delivery:** Keep pages lightweight, instant to load on mobile networks, and 100% readable without JavaScript or motion.

## Accessibility & Inclusion

- Target **WCAG 2.2 Level AA** across all surfaces (`>=4.5:1` contrast for normal text, `>=3:1` for large text and essential UI boundaries, `>=44x44px` primary touch targets, visible `:focus-visible` outlines, logical heading hierarchy, and meaningful `prefers-reduced-motion` states that preserve interactive feedback).
