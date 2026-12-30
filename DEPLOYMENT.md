# Release guide

## Preview and validate

Use Node 24 with npm. Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build` and `npm run check:export`. Inspect `out/` with a static HTTP server. The site needs no Next.js runtime. Test keyboard navigation, narrow screens, the opening technology services slide, service enquiries, all three product links and the Guad Books demo link.

## Enquiries

1. The default build has no Turnstile key. It provides a product-specific email link and direct phone and WhatsApp contacts. This path stores no form data. Preserve it until the backend is ready.
2. Confirm the target Supabase project against `supabase/config.toml`. Take a backup and compare the live table, named service constraint and roles to `supabase/schema.sql`. The schema file describes the baseline. Do not run it again on an existing database.
3. Test `supabase/migrations/20261230000100_product_enquiries.sql` in staging first. The transaction adds a product field with an empty default, extends the service list including historical Training records and limits submissions per normalised email. Identical messages for the same product and topic are limited to one per minute, with five total submissions per ten minutes per sender. Confirm row counts and anonymous access restrictions. Consider a perimeter traffic limit on the endpoint as well.
4. Configure Turnstile for the permitted hosts. Set the function secret `TURNSTILE_SECRET_KEY` and `ALLOWED_ORIGIN` to the exact comma-separated origins `https://www.leeqtech.org,https://leeqtech.org`. Use separate staging values for tests. The server needs Supabase’s `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Never expose these credentials in client configuration.
5. Deploy the revised `contact` function to the matching project after the migration. It verifies the origin, fields, consent, body size, honeypot, Turnstile token and hostname. Only a confirmed database insert returns 201. No email notification provider is configured. Review enquiries in the authorised Supabase dashboard.
6. Configure build variables `NEXT_PUBLIC_CONTACT_ENDPOINT` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` per `.env.example`. Rebuild. Check 201 success with a consented staging submission, 429 on repetition, invalid input, failed verification, storage errors and recovery. Check receipt in staging and confirm anonymous clients cannot read or insert data directly.

## Website

The existing Workers Builds configuration uses `main` for production and `npm run build` to generate `out`. Publish only after release approval, using the existing Cloudflare project and `wrangler.jsonc`. Its deployment command is `npx wrangler deploy`. No product subdomains or AWS infrastructure are required.

Both HTTPS hosts previously served the site. The canonical URL remains `https://www.leeqtech.org`. In Cloudflare, verify DNS and certificates for both hosts before configuring a permanent redirect from the bare domain to www that preserves path and query. Check for conflicting reverse redirects. Verify robots, sitemap, direct deep links and crawlable content from outside the company network. Check compression, cache headers and mobile performance on the deployed host. Retain protection on sensitive endpoints.

## Rollback

Restore the prior Workers deployment and matching function version if needed. A rebuild without the public site key restores email-only web enquiries. The migration supports old submissions. Keep the extended table and historical values during rollback. Review the backup and new records before any separate schema reversal.

## Optional browser regression check

Use the default unconfigured build for this test. Serve `out` on the loopback interface at port 4175 (for example, `python3 -m http.server 4175 --bind 127.0.0.1 --directory out`). With Playwright available locally, run `node scripts/check-browser.cjs`. To install the optional tooling use `npm install --no-save playwright@1.62.1` and `npx playwright install chromium`, or point `CHROMIUM_PATH` at an existing compatible Chromium executable. The script restricts requests to the local preview and uses a simulated widget and endpoint to test success and failure, without storing enquiries.
