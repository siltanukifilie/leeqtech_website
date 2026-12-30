// Use Node's TypeScript stripping to exercise the production handler without real credentials or a network.
import test from 'node:test';
import assert from 'node:assert/strict';

test('contact endpoint checks origin, verification and storage before reporting success', async (t) => {
  const origin = 'https://www.leeqtech.org';
  const env = {
    ALLOWED_ORIGIN: origin + ', https://leeqtech.org',
    SUPABASE_URL: 'https://example.invalid',
    SUPABASE_SERVICE_ROLE_KEY: 'fake',
    TURNSTILE_SECRET_KEY: 'fake',
  };
  let handle;
  globalThis.Deno = {
    env: { get: (key) => env[key] },
    serve: (handler) => {
      handle = handler;
    },
  };
  t.after(() => {
    delete globalThis.Deno;
  });
  await import('../supabase/functions/contact/index.ts');
  let stored = 0,
    hostname = 'www.leeqtech.org',
    status = 201;
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify')
      return Response.json({ success: true, hostname });
    assert.equal(url, 'https://example.invalid/rest/v1/leeqtech_enquiries');
    const body = JSON.parse(init.body);
    assert.equal(body.product, 'Guad Books');
    assert.ok(!('token' in body));
    stored++;
    return new Response('', { status });
  });
  const payload = {
    name: 'Test Name',
    email: 'person@example.org',
    service: 'Guad Books demonstration',
    product: 'Guad Books',
    message: 'Please arrange a product demo.',
    consent: true,
    token: 'example',
  };
  const send = async (data = payload, source = origin) =>
    handle(
      new Request('https://example.invalid/', {
        method: 'POST',
        headers: { origin: source, 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    );
  assert.equal((await send(payload, 'https://other.example')).status, 403);
  assert.equal((await send({ ...payload, token: '' })).status, 400);
  assert.equal((await send({ ...payload, message: 'a'.repeat(20001) })).status, 413);
  assert.equal((await send(payload, 'https://leeqtech.org')).status, 400);
  assert.equal(stored, 0);
  assert.equal((await send()).status, 201);
  hostname = 'leeqtech.org';
  assert.equal((await send(payload, 'https://leeqtech.org')).status, 201);
  status = 429;
  assert.equal((await send(payload, 'https://leeqtech.org')).status, 429);
  status = 500;
  assert.equal((await send(payload, 'https://leeqtech.org')).status, 503);
});
