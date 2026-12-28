# ANITHIUM Website — Engineering Guidelines

## Brand and product direction
- Official domain: anithium.com. Repository: anithium/anithium.in.
- Positioning: engineering services and proprietary technology products.
- Visual direction: neutral black, white and greys; no decorative accent color by default.
- Never invent clients, testimonials, outcomes, certifications, team size or performance metrics.
- Preserve the supplied ANITHIUM symbol; do not redraw or distort it without approval.

## Technical standards
- Next.js App Router, TypeScript, Tailwind CSS v4 and pnpm.
- Prefer Server Components. Add "use client" only for browser state, event handlers or client-only libraries.
- Separate content, configuration, presentation and domain logic.
- Use semantic HTML, accessible names, keyboard support and visible focus states.
- Validate untrusted input at server boundaries. Never commit secrets.
- Avoid unnecessary dependencies and client-side JavaScript.
- Use responsive, mobile-first layouts and support prefers-reduced-motion.

## Before completing a phase
- Run pnpm lint, pnpm typecheck and pnpm build when runtime is available.
- Inspect changed files and verify links, metadata and responsive behavior.
- Document checks that could not be run and why.
