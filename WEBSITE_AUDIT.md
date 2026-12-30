# LeeqTech website review

This comparison documents the first release (dc11cde). The homepage now opens with technology services and presents the three products together. Guad Books remains featured in the product catalogue.

## Original review

The updated site keeps the existing colours, brand artwork, typography, rounded surfaces, skyline, service interactions and chat. The first carousel slide and featured product now lead to Guad Books. Each product page describes its audience, development stage, planned workflow and enquiry path.

## Visual comparison

Desktop captures use a 1440 × 900 viewport. The menu uses a 375 × 812 viewport. Images are reduced for review and show selected portions of the pages. The baseline is commit `a850d682` with the original web fonts served locally during testing. The updated captures show the unconfigured form fallback. They predate a final small-screen background filter and image loading optimisation.

| Page | Before | After |
| --- | --- | --- |
| Home | ![Original home](docs/review/before-home.webp) | ![Guad Books first](docs/review/after-home.webp) |
| Products | ![Original catalogue](docs/review/before-products.webp) | ![Featured catalogue](docs/review/after-products.webp) |
| About | ![Original company page](docs/review/before-about.webp) | ![Updated company page](docs/review/after-about.webp) |
| Contact | ![Original contact](docs/review/before-contact.webp) | ![Email and WhatsApp](docs/review/after-contact.webp) |
| Mobile menu | ![Original menu](docs/review/before-menu.webp) | ![Product navigation](docs/review/after-menu.webp) |

### New Guad Books page

There was no dedicated product route in the baseline. The previous catalogue redirected to another brand. The following is a screenshot of the marketing page. Product artwork is illustrative.

![Guad Books page](docs/review/after-products-guad-books.webp)

## Findings and actions

| Priority | Observation | Change | Outstanding |
| --- | --- | --- | --- |
| High | Public email used a different domain and phone links disagreed | Shared contact configuration and chatbot updates | Verify live receipt after release |
| High | Contact submission depended on an unavailable verification key | Explicit fallback, product and organisation fields, verified handler, schema migration | Deploy and check the backend in staging |
| High | Product links led to an unrelated brand or generic enquiry | Three local routes, stage labels and targeted contact links | Confirm exact product readiness and demo assets |
| Medium | Consulting appeared before owned software | Product-first carousel, menu, catalogue and flagship CTA | Check public indexing after release |
| Medium | Empty social controls and no company policies | Conditional profiles, company identity and draft notices | Legal and operational review |
| Medium | Large images and external font dependency | WebP build steps, responsive images and locally served fonts | Measure real traffic and interaction latency |

## Validation

- Clean install, TypeScript, production build and five Node tests passed. The local reference scanner checked 22 HTML documents including legacy redirects and error pages, 687 links, 68 image references and 164 fragments. The second check covered canonical URLs, contact links, structured data and metadata across 16 sitemap entries.
- Chromium checks used 320 × 568, 375 × 812, 430 × 932, 768 × 1024, 1366 × 768, 1440 × 900 and 1920 × 1080. The review covered the homepage, three product details, catalogue, contact, services, about, FAQ, insights, an article and policy pages.
- Product selection, demo email, chat and simulated verification were exercised locally. A simulated 503 retained the input, and a 201 reset the form. The server tests use mocked external services. No real customer submissions were sent.
- Tested the migration on a disposable local PostgreSQL-compatible PGlite database with simulated Supabase roles. An old Training row survived, the new product category was accepted, repeat and excess submissions were rejected, and anonymous reads and writes failed. The live database and provider configuration were untouched.

## Mobile Lighthouse results

Three local Lighthouse 13.9.1 runs used the production homepage export in Chromium with a gzip-enabled loopback server. These lab scores vary with the host. They do not measure Cloudflare or real visitors.

| Check | Run 1 | Run 2 | Run 3 | Median |
| --- | ---: | ---: | ---: | ---: |
| Performance | 78 | 92 | 83 | 83 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| Largest contentful paint | 2.2 s | 2.2 s | 2.2 s | 2.2 s |
| Cumulative layout shift | 0 | 0 | 0 | 0 |
| Total blocking time | 900 ms | 330 ms | 650 ms | 650 ms |

Median performance remains below the target of 90. Profile JavaScript hydration and main-thread work on representative mobile hardware after release. Interaction to Next Paint needs real interaction data. Automated accessibility results do not certify WCAG compliance.
