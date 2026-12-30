import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const site = 'https://www.leeqtech.org';
const sitemap = await readFile('out/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const titles = new Set(),
  descriptions = new Set();
for (const url of urls) {
  const { pathname, origin } = new URL(url);
  assert.equal(origin, site);
  const html = await readFile('out' + pathname + 'index.html', 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), url + ' title');
  assert(description && !descriptions.has(description), url + ' description');
  titles.add(title);
  descriptions.add(description);
  assert(html.includes(`rel="canonical" href="${url}"`), url + ' canonical');
  assert(
    html.includes('name="twitter:card"') && html.includes('property="og:image"'),
    url + ' social metadata',
  );
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
  assert(
    !/leeqtech\.com|Nyarugage|guadtax\.lovable|Social profiles are not linked yet|250792468682/i.test(
      html,
    ),
    url,
  );
  assert(
    html.includes('mailto:sltanu@leeqtech.org') && html.includes('https://wa.me/250792468681'),
    url,
  );
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(
    (m) => JSON.parse(m[1]),
  );
  assert(
    schemas.some((s) => s['@graph']?.some((x) => x['@type'] === 'Organization')),
    url,
  );
  const type =
    pathname.startsWith('/products/') && pathname != '/products/'
      ? 'SoftwareApplication'
      : pathname === '/faq/'
        ? 'FAQPage'
        : pathname.startsWith('/blog/') && pathname != '/blog/'
          ? 'Article'
          : null;
  if (type)
    assert(
      schemas.some((s) => s['@type'] === type),
      url + ' ' + type,
    );
  if (pathname === '/') {
    assert.match(html, /<article class="hero-carousel__slide is-active"[^>]*Technology services/);
    const main = html.split('<main')[1].split('</main>')[0];
    const services = main.indexOf('id="services-heading"');
    const products = main.indexOf('id="products-heading"');
    assert(services > 0 && services < products, 'Show services before products');
    assert.equal(main.match(/class="service-card service-flip-card"/g)?.length, 6);
    assert.equal(main.match(/class="product-card"/g)?.length, 3);
    assert.match(main, /href="\/services\/">Explore our services/);
    assert.match(main, /href="\/contact\/">Discuss a project/);
  }
}
for (const path of [
  'products/guad-books',
  'products/organizeme',
  'products/habconnect',
  'privacy-policy',
  'cookie-policy',
  'terms-of-use',
])
  assert(urls.includes(site + '/' + path + '/'), path);
console.log(
  'Verified metadata, contact links and structured data on ' + urls.length + ' public pages.',
);
