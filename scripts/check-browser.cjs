const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const p = await b.newPage({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' });
    p.setDefaultTimeout(10000);
    const site = 'http://127.0.0.1:4175',
      errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    // Never submit a test request outside the local preview.
    await p.route('**/*', (route) =>
      new URL(route.request().url()).origin === site ? route.continue() : route.abort(),
    );
    for (const [width, height] of [
      [320, 568],
      [375, 812],
      [430, 932],
      [768, 1024],
      [1366, 768],
      [1440, 900],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await p.goto(site);
      // Wait for hydration before interacting with the static export.
      await p.locator('.digital-background[data-motion="running"]').waitFor({ state: 'attached' });
      if (width <= 820) await p.getByRole('button', { name: 'Open menu' }).click();
      const button = p.getByRole('button', { name: 'Products menu' });
      await button.click();
      await p.keyboard.press('Escape');
      assert.equal(await button.getAttribute('aria-expanded'), 'false');
      if (width <= 820) await p.keyboard.press('Escape');
      await p.getByRole('button', { name: 'Next slide' }).click();
      await p
        .locator('.hero-carousel__slide.is-active')
        .filter({ hasText: 'From prototype to launch.' })
        .waitFor();
      await p.getByRole('button', { name: 'Previous slide' }).click();
      await p
        .locator('.hero-carousel__slide.is-active')
        .filter({ hasText: 'Technology services' })
        .waitFor();
      await p.getByRole('button', { name: 'Show Consulting details' }).click();
      await p.getByRole('button', { name: 'Show Consulting summary' }).click();
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    }
    await p.setViewportSize({ width: 375, height: 812 });
    await p.goto(site + '/products/guad-books/');
    await p.locator('.product-lead a.button').click();
    await p.getByText('Request a demo by email').waitFor();
    assert.match(
      await p.getByText('Request a demo by email').getAttribute('href'),
      /mailto:sltanu@leeqtech.org\?subject=Guad%20Books%20demonstration/,
    );
    await p.getByRole('button', { name: 'Ask LeeQ' }).click();
    await p.getByText('Can I try Guad Books?').click();
    await p.getByText(/flagship accounting platform in development/).waitFor();
    await p.getByRole('button', { name: 'Close chatbot' }).click();
    console.log('Product CTA, email fallback and chatbot OK');
    let sent = 0,
      code = 503,
      body;
    await p.addInitScript(() => {
      window.LEEQ_CONFIG = {
        contactEndpoint: location.origin + '/test',
        turnstileSiteKey: 'test-only',
      };
      window.turnstile = {
        ready: (fn) => fn(),
        render: (element, options) => {
          options.callback('mock');
          return 'demo';
        },
        remove: () => {},
        reset: () => {},
        getResponse: () => 'mock',
      };
    });
    await p.route('**/test', async (r) => {
      sent++;
      body = r.request().postDataJSON();
      return r.fulfill({ status: code, body: '{}' });
    });
    await p.goto(site + '/contact/?product=Guad%20Books');
    await p.locator('input[name=name]').fill('Test Person');
    await p.locator('input[name=email]').fill('test@example.org');
    await p.locator('input[name=company]').fill('Test Ltd');
    await p.locator('input[name=consent]').check();
    assert.equal(await p.locator('[name=product]').inputValue(), 'Guad Books');
    assert.equal(await p.locator('[name=service]').inputValue(), 'Guad Books demonstration');
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    await p.getByText('Send enquiry', { exact: true }).click();
    await p.getByText(/could not confirm delivery/).waitFor();
    assert.equal(sent, 1);
    assert.equal(body.company, 'Test Ltd');
    assert.equal(await p.locator('input[name=name]').inputValue(), 'Test Person');
    await p.reload();
    code = 201;
    await p.locator('input[name=name]').fill('Test Person');
    await p.locator('input[name=email]').fill('test@example.org');
    await p.locator('input[name=consent]').check();
    await p.locator('select[name=product]').selectOption({ label: 'OrganizeMe' });
    await p.getByText('Send enquiry', { exact: true }).click();
    await p.getByText(/enquiry has been received/).waitFor();
    assert.equal(sent, 2);
    assert.equal(body.service, 'OrganizeMe enquiry');
    assert.equal(await p.locator('input[name=name]').inputValue(), '');
    assert.deepEqual(errors, []);
    console.log('Mocked 503 retained data and 201 reset form, switching product OK');
  } finally {
    await b.close();
  }
})();
