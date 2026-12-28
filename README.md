# ANITHIUM Website

Official website codebase for **ANITHIUM** — an independent technology practice connecting software engineering, applied AI and digital products.

- Public brand domain: https://anithium.com
- Source repository: https://github.com/anithium/anithium.in
- Visual direction: Mineral Teal (warm porcelain, mineral teal, signal lime and deep forest)
- Positioning: Engineering services + proprietary products

## Technology
- Next.js 16 App Router, React 19, TypeScript (strict mode)
- Tailwind CSS v4 and pnpm
- Lucide React icons
- Zod for server-side input validation
- Motion for restrained, reduced-motion-aware transitions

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
- `/contact` — Contact form and direct contact
- `/api/contact` — Validated contact submission endpoint
- `/sitemap.xml` and `/robots.txt` — Search engine discovery

## Project organization
```text
src/
  app/          Routes, metadata, API handlers, sitemap and robots
  components/   Shared layout, forms, UI and page sections
  config/       Brand, site and navigation configuration
  content/      Service and editorial content
  lib/          Shared utilities and validation
  styles/       Global design tokens and styles
  types/        Shared TypeScript types
public/         Static brand assets, images and icons
tests/          Unit and end-to-end tests
```

## Contact delivery setup
The contact form sends messages through the Resend email API. Configure these server-only variables in your deployment environment:

- `RESEND_API_KEY` — Resend API key
- `CONTACT_TO_EMAIL` — inbox that receives enquiries
- `CONTACT_FROM_EMAIL` — verified sender address/domain in Resend

Copy `.env.example` to `.env.local` for local development. Until all three values are configured, the endpoint returns a clear configuration error and the contact page keeps the official LinkedIn fallback. Do not expose these values with a `NEXT_PUBLIC_` prefix or commit real credentials.

The endpoint validates input on the server, checks browser request origins, limits request-body size, times out the email provider request and includes a honeypot field. Configure rate limiting at the hosting edge or through a shared rate-limit service before a public launch; this application does not claim to provide distributed rate limiting.

## Security and SEO
- Security headers are configured centrally in `next.config.ts`.
- `/api/` is excluded from crawler access in `robots.txt`.
- Sitemap URLs are normalized to avoid duplicate trailing-slash variants.
- Organization structured data is emitted from the root layout.
- Canonical URLs and social metadata use the configured public site URL.

Before launch, verify the live domain, deploy HTTPS, confirm the HSTS policy matches the final subdomain setup, test all routes and forms, and configure edge rate limiting and monitoring.

## Content and trust
The work page distinguishes in-house explorations from public client case studies. No client names, testimonials, certifications or performance claims are invented. The ANITHIUM symbol in the repository is a provisional placeholder pending replacement with the supplied original brand asset.

## Domain and deployment
The intended public domain is `anithium.com`. Configure DNS and production deployment only after registrar and hosting access are confirmed.
