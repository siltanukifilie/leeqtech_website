# LeeqTech Website

A responsive company website covering Consulting, Web and Mobile Application Development, AI Technology, Data Engineering, IT Solutions and Automation. Built with Next.js 16 App Router, React 19 and TypeScript, with Lucide icons and a static export. A Supabase Edge Function handles enquiries once configured.

## Local preview

Requires Node.js 22 or later. Install the locked dependencies before starting the site:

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
| `npm test` | Run the automated validation tests. |

The exported frontend does not require a Node.js server in production. Enquiry handling remains in the separate Supabase backend.

## Current state

- The Next.js migration and redesign are local changes. This work does not publish the redesign or update the live backend.
- The site retains the existing six services, products and article copy. Shared content is in `src/lib/content.ts`.
- GitHub repository: [siltanukifilie/leeqtech_website](https://github.com/siltanukifilie/leeqtech_website).
- Existing backend: Supabase project `gbzjapigsmkzofjsibib` (LeeqTech), with the enquiries table and contact Edge Function previously deployed.
- Pending: Cloudflare Turnstile site/secret keys and the Edge Function ALLOWED_ORIGIN setting. Contact submission remains disabled until these are configured.
- The local service list now uses Development. Before enabling live enquiries, update the deployed contact validator and database service constraint to accept Development. Preserve any historical Training enquiry records when updating the constraint.
- Contact submissions remain disabled until the configuration is complete. No submissions are saved locally or falsely reported as delivered.

## Design preferences

Use rounded corners for component surfaces. Reuse the radius tokens in `src/app/globals.css` for panels, cards, image frames, buttons and form controls. Preserve rounded corners on mobile and in hover, focus, open and disabled states; do not introduce square-edged component variants. The full-width Africa skyline banner is an explicit exception: keep its corners straight. Full-width page backgrounds and simple divider lines remain part of the page canvas.

## Public frontend configuration

Create an untracked `.env.local` file at the repository root:

```dotenv
NEXT_PUBLIC_CONTACT_ENDPOINT=https://gbzjapigsmkzofjsibib.supabase.co/functions/v1/contact
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-public-turnstile-site-key
```

Both values are public and are included in the browser bundle. The endpoint defaults to the existing LeeqTech contact function; a Turnstile site key must still be configured. Do not put a Turnstile secret key, Supabase service-role key or other server credentials in any `NEXT_PUBLIC_` variable.

Restart the development server after changing `.env.local`. For a future hosted build, set the same public variables in the host's build environment and rebuild the site; an existing static export does not pick up environment changes at runtime.

## Connect Supabase

1. Use the [existing LeeqTech project](https://supabase.com/dashboard/project/gbzjapigsmkzofjsibib). Do not create a duplicate.
2. The `create_leeqtech_enquiries` migration is already applied; `supabase/schema.sql` records its schema. RLS is enabled and public read/write permissions are revoked. The informational no-policy advisor is intentional because only the server handler writes enquiries.
3. Configure Cloudflare Turnstile for the site's exact domain.
4. Set Edge Function secrets `ALLOWED_ORIGIN` (exact origin, without a trailing slash) and `TURNSTILE_SECRET_KEY`. Supabase provides the server-side `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` environment variables. Never add service credentials to the frontend or GitHub.
5. The `contact` function was previously deployed. JWT checking is disabled only for this public endpoint; the handler validates the exact origin, Turnstile token and hostname, payload sizes and fields before storing data. Apply the Development validator and database constraint update described above before enabling enquiries.
6. Set the two public frontend variables shown above and rebuild. A future frontend deployment must use a Turnstile site key and backend origin configuration that match its domain.
7. Test valid and invalid submissions on the real domain. Confirm the database receives the valid enquiry, invalid requests are rejected, and anonymous clients cannot read enquiries. Run Supabase security advisors before launch.

Enquiries are visible to the owner through the Supabase Table Editor. This version does not send email notifications. Establish your retention policy and privacy contact before collecting enquiries. Turnstile provides abuse protection; consider additional server rate limits if traffic requires them.

## GitHub handoff

The repository is [siltanukifilie/leeqtech_website](https://github.com/siltanukifilie/leeqtech_website). Review the local migration and run the build, type checks and tests before any future push or deployment. Supabase hosts the backend; a static website host serves the frontend.

## Cloudflare Workers static hosting

The existing Cloudflare project is named `leeqtech-website` and uses Workers Builds.
For a future deployment, `wrangler.jsonc` publishes the generated `out/` directory. The settings below document that workflow; no deployment is part of the local redesign.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: repository root (`/`)
- Production branch: `main`

Set only the public frontend variables in the Cloudflare build environment. Keep the Turnstile secret and Supabase service credentials in the backend environment. Use a fresh build after changing public configuration. A domain can be connected through the Cloudflare project's Domains settings after a future deployment succeeds.

The former static implementation is preserved in `drafts/legacy-site/`. Run `npm run check:export` after a build to check internal links, anchors and image assets in the generated site.
