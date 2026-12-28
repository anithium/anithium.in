# ANITHIUM Website

Official website codebase for **ANITHIUM** — an independent technology practice connecting software engineering, applied AI and digital products.

- Public brand domain: https://anithium.com
- Source repository: https://github.com/anithium/anithium.in
- Visual identity: Mineral Teal (warm porcelain, mineral teal, signal lime and deep forest)
- Positioning: Engineering services + proprietary products

## Technology
- Next.js 16 App Router, React 19, TypeScript (strict mode)
- Tailwind CSS v4 and pnpm
- Lucide React icons
- Zod and Motion are available for future validated interactions and animation

## Requirements
- Node.js 22+
- pnpm 10+

## Getting started
```bash
corepack enable
pnpm install
pnpm dev
```
Open http://localhost:3000.

## Quality checks
```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Routes
- `/` — Homepage
- `/capabilities` — Services overview
- `/capabilities/[slug]` — Individual capability pages
- `/work` — Work and in-house explorations
- `/products` — Proprietary product overview
- `/approach` — Engineering process
- `/about` — About ANITHIUM
- `/insights` — Editorial index
- `/insights/[slug]` — Insight articles
- `/contact` — Contact information
- `/sitemap.xml` and `/robots.txt` — Search engine discovery

## Project organization
```text
src/
  app/          Routes, metadata, sitemap and robots
  components/   Shared layout, UI and page sections
  config/       Brand, site and navigation configuration
  content/      Service and editorial content
  lib/          Shared utilities and integrations
  hooks/        Reusable React hooks
  styles/       Global design tokens and styles
  types/        Shared TypeScript types
public/         Static brand assets, images and icons
tests/          Unit and end-to-end tests
```

## Content and trust
The work page distinguishes in-house explorations from public client case studies. No client names, testimonials, certifications or performance claims are invented. Contact currently directs visitors to the official LinkedIn page until a verified inbox and delivery integration are configured.

## Environment
Copy `.env.example` to `.env.local`. Never commit real credentials.

## Domain and deployment
The intended public domain is `anithium.com`. Configure DNS and production deployment only after registrar and hosting access are confirmed.
