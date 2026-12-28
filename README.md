# ANITHIUM Website

Official website codebase for **ANITHIUM** — an independent technology practice building software, applied AI systems and digital products.

- Public brand domain: https://anithium.com
- Source repository: https://github.com/anithium/anithium.in
- Positioning: Engineering services + proprietary products
- Visual direction: Neutral monochrome identity

## Technology
- Next.js 16 App Router, React 19, TypeScript (strict mode)
- Tailwind CSS v4 and pnpm
- Motion for purposeful interface animation
- Zod for boundary validation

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

## Project organization
```text
src/
  app/          Routes, layouts and route handlers
  components/   Shared UI, layout, navigation and page sections
  config/       Brand, site and navigation configuration
  content/      Service, project and editorial content
  lib/          Shared utilities and integrations
  hooks/        Reusable React hooks
  styles/       Global and component-level styling
public/         Static brand assets, images and icons
tests/          Unit and end-to-end tests
```

## Environment
Copy `.env.example` to `.env.local`. Never commit real credentials.

## Brand assets
The uploaded raster logo is the visual source of truth. Add approved transparent SVG/PNG variants under `public/brand/` during brand asset preparation. Do not approximate or alter the symbol.

## Domain and deployment
The intended public domain is `anithium.com`. Configure DNS and production deployment only after registrar and hosting access are confirmed. The repository name does not determine the public domain.
