# ANITHIUM production deployment

This repository is ready to deploy as a Next.js application. The production launch still requires access to the hosting account, DNS provider and the service credentials listed below.

## 1. Hosting

Recommended initial setup: Vercel.

1. Import `anithium/anithium.in` into the Vercel account.
2. Select the Next.js framework preset.
3. Set the production branch to `main`.
4. Use Node.js 22 or newer and pnpm 10.
5. Add the environment variables below to Production and Preview as appropriate.
6. Deploy and wait for the build to complete.

Build command: `pnpm build`  
Install command: `pnpm install`

## 2. Required environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public canonical website URL; use `https://anithium.com` |
| `RESEND_API_KEY` | Yes for contact delivery | Resend API credential |
| `CONTACT_TO_EMAIL` | Yes for contact delivery | Inbox receiving enquiries |
| `CONTACT_FROM_EMAIL` | Yes for contact delivery | Verified sender identity in Resend |
| `UPSTASH_REDIS_REST_URL` | Yes for contact delivery | Upstash Redis REST endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | Yes for contact delivery | Upstash Redis REST token |

Keep Resend and Upstash credentials server-side. Never use a `NEXT_PUBLIC_` prefix for secrets.

The contact endpoint deliberately fails closed when Redis is unavailable or its configuration is missing. It will return a service error instead of sending an un-rate-limited message. Configure a Redis database before enabling the public contact form.

## 3. Domain and HTTPS

1. Add `anithium.com` and `www.anithium.com` to the hosting project.
2. Apply the exact DNS records displayed by the hosting provider at the domain's DNS host. Do not copy generic IP addresses from an unrelated setup.
3. Choose one canonical hostname. The current canonical URL is `https://anithium.com`.
4. Configure `www` to redirect to the apex domain (or update `NEXT_PUBLIC_SITE_URL` and canonical metadata if you choose www).
5. Wait until the hosting provider confirms the domain and HTTPS certificate are active.

Do not enable HSTS preload or `includeSubDomains` until every relevant subdomain is confirmed to support HTTPS.

## 4. Launch verification

After deployment:

- [ ] Homepage loads on desktop and mobile.
- [ ] Header navigation, footer links and all internal routes work.
- [ ] Capability, product and insight detail routes render correctly.
- [ ] Unknown URLs show the branded 404 page.
- [ ] `/robots.txt` and `/sitemap.xml` return valid responses.
- [ ] Page titles, canonical URLs and Open Graph metadata match each route.
- [ ] Contact form validation, success, failure and rate-limit states behave correctly.
- [ ] A real enquiry reaches the configured inbox.
- [ ] A sixth request from the same IP within the fixed window is rate limited.
- [ ] Keyboard navigation, visible focus and reduced-motion behavior are checked.
- [ ] No secrets or environment values are exposed in the browser bundle.

## 5. Operational notes

- Monitor the hosting deployment and contact endpoint.
- Monitor Upstash availability and Resend delivery failures.
- Keep an eye on dependency and security advisories.
- Confirm the approved ANITHIUM logo and favicon render correctly on light and dark surfaces.
- Re-run `pnpm check` after content or code changes.

## Launch blockers outside this repository

A code commit cannot configure DNS, connect external service accounts, verify a sender domain, or provision production secrets. Those actions require authorised access to the hosting, domain, Resend and Upstash accounts. The supplied original logo has been integrated into the repository; confirm its appearance against the approved source during visual QA.
