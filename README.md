# ANITHIUM

The official website for ANITHIUM, an independent technology and innovation company.

The website presents the company's identity, capabilities, approach, and contact information.

## Frontend

The Next.js application lives in the `frontend/` directory.

### Requirements

- Node.js 20 or later
- npm

### Local development

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Quality checks

Run these before pushing frontend changes:

```bash
npm run lint
npm run typecheck
npm run build
```

### Project structure

```text
frontend/
  public/
    images/                 # Brand marks and static image assets
  src/
    app/
      globals.css           # Global design system and responsive styles
      layout.tsx            # Root layout, fonts and SEO metadata
      page.tsx              # Homepage composition (sections assembled here)
      robots.ts
      sitemap.ts
    components/
      layout/
        site-header.tsx     # Desktop header and mobile navigation shell
        mobile-nav.tsx      # Mobile menu interaction
        site-footer.tsx     # Global footer
      motion/
        ambient-world.tsx   # Optional ambient particle background
        particle-text.tsx   # Homepage hero particle-forming headline
        reveal.tsx          # Reusable in-view reveal animation
        scroll-effects.tsx  # Scroll-triggered effects
      sections/
        hero-section.tsx
        point-of-view-section.tsx
        capabilities-section.tsx
        approach-section.tsx
        about-section.tsx
        contact-section.tsx
    data/
      site-content.ts       # Editable capabilities and approach content
    styles/
      base.css              # Tokens, reset and shared primitives
      navigation.css        # Header and mobile navigation
      hero.css              # Hero section layout
      orbital-system.css    # Solar-system / orbital illustration
      sections.css          # Main content sections
      footer.css            # Footer styles
      responsive.css        # Tablet and mobile breakpoints
      typography.css        # Font scale and text hierarchy
      particle-text.css     # Particle headline canvas stage
  package.json
  next.config.ts
  tsconfig.json
```

## Where to make changes

- **Homepage content and section order:** `frontend/src/app/page.tsx`
- **Hero headline particle animation:** `frontend/src/components/motion/particle-text.tsx`
- **Hero and orbital illustration:** `frontend/src/components/sections/hero-section.tsx`
- **Capabilities and approach text:** `frontend/src/data/site-content.ts`
- **Individual section copy/layout:** matching file under `frontend/src/components/sections/`
- **Header and mobile navigation:** `frontend/src/components/layout/`
- **Fonts and type scale:** `frontend/src/styles/typography.css`
- **Colours and shared design tokens:** `frontend/src/styles/base.css`
- **Responsive breakpoints:** `frontend/src/styles/responsive.css`
- **Solar-system illustration:** `frontend/src/styles/orbital-system.css`
- **Particle headline stage:** `frontend/src/styles/particle-text.css`
- **Global stylesheet entry point:** `frontend/src/app/globals.css`
- **SEO metadata and global font loading:** `frontend/src/app/layout.tsx`

Keep each page section self-contained. Add new homepage sections under `components/sections/`, then import and arrange them in `app/page.tsx`.
