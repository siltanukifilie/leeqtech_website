# LeeqTech Website

Leeq Technologies LTD provides technology consulting, software development, AI, data engineering, IT and automation services from Kigali. It also builds Guad Books, OrganizeMe and HabConnect. The website uses Next.js 16, React 19, TypeScript, Lucide, and a static export. See the [visual review](WEBSITE_AUDIT.md), [deployment guide](DEPLOYMENT.md), [content checklist](CONTENT_REQUIRED.md), [application review](AWS_ACTIVATE_READINESS.md) and [change log](CHANGELOG.md).

## Local preview

Requires Node.js 24 (tested) or 22.18+ with native TypeScript stripping. Install the locked dependencies before starting the site:

```sh
npm ci
npm run dev
```

Open [http://localhost:4173](http://localhost:4173).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server on port 4173. |
| `npm run build` | Build the site and export static files to `out/`. |
| `npm run typecheck` | Check the TypeScript source without producing a build. |
| `npm test` | Exercise input validation and the contact function with mocked services. |
| `npm run check:export` | After the build, check local references, metadata, company links and structured data. |

The exported frontend does not require a Node.js server in production. Enquiry handling remains in the separate Supabase backend.

## Editing the site

- Company contacts and optional public profiles live in `src/config/company.ts`. Empty lists are hidden.
- `src/lib/products.ts` drives the catalogue, hero and static product pages. `src/lib/content.ts` holds services, articles and FAQs.
- `npm run dev` and `npm run build` regenerate optimised WebP assets and local Inter and Outfit fonts with licence files. Keep originals in `public/assets`. Deploy the entire export, including `optimised`.
- The website works without a Turnstile key using direct email and WhatsApp. See [deployment](DEPLOYMENT.md) for enabling form storage.

## Design preferences

Use rounded corners for component surfaces. Reuse the radius tokens in `src/app/globals.css` for panels, cards, image frames, buttons and form controls. Preserve rounded corners on mobile and in hover, focus, open and disabled states; do not introduce square-edged component variants. The full-width Africa skyline banner is an explicit exception: keep its corners straight. Full-width page backgrounds and simple divider lines remain part of the page canvas.
