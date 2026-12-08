import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { handleNewsletterRequest, resetNewsletterRateLimit } from '../../api/newsletter';

function makeRequest(
  method: string,
  body?: unknown,
  headers: Record<string, string> = {
    'content-type': 'application/json',
    'x-forwarded-for': '203.0.113.10',
  }
): Request {
  return new Request('https://northbound-summit.com/api/newsletter', {
    method,
    headers,
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/newsletter handler', () => {
  const originalWebhook = process.env.NEWSLETTER_WEBHOOK_URL;

  beforeEach(() => {
    resetNewsletterRateLimit();
    delete process.env.NEWSLETTER_WEBHOOK_URL;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalWebhook === undefined) {
      delete process.env.NEWSLETTER_WEBHOOK_URL;
    } else {
      process.env.NEWSLETTER_WEBHOOK_URL = originalWebhook;
    }
  });

  it('rejects non-POST methods with 405', async () => {
    const res = await handleNewsletterRequest(makeRequest('GET'));
    expect(res.status).toBe(405);
    expect(res.headers.get('allow')).toBe('POST');
  });

  it('rejects non-JSON requests with 415', async () => {
    const res = await handleNewsletterRequest(
      makeRequest('POST', 'email=a@b.com', { 'content-type': 'text/plain' })
    );
    expect(res.status).toBe(415);
  });

  it('rejects invalid emails with 400', async () => {
    const res = await handleNewsletterRequest(makeRequest('POST', { email: 'not-an-email' }));
    expect(res.status).toBe(400);
    const data = (await res.json()) as { ok: boolean };
    expect(data.ok).toBe(false);
  });

  it('accepts valid email subscription cleanly', async () => {
    const res = await handleNewsletterRequest(
      makeRequest('POST', { email: 'cto@northbound-summit.com', locale: 'fr', company: '' })
    );
    expect(res.status).toBe(200);
    const data = (await res.json()) as { ok: boolean; accepted: boolean; locale: string };
    expect(data).toEqual({ ok: true, accepted: true, locale: 'fr' });
  });

  it('silently ignores honeypot bot submissions without calling external webhook', async () => {
    process.env.NEWSLETTER_WEBHOOK_URL = 'https://hooks.example.com/newsletter';
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const res = await handleNewsletterRequest(
      makeRequest('POST', {
        email: 'bot@example.com',
        locale: 'en',
        company: 'Automated Bot Corp',
      })
    );

    expect(res.status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('enforces sliding-window per-IP rate limiting', async () => {
    for (let i = 0; i < 5; i += 1) {
      const okRes = await handleNewsletterRequest(
        makeRequest('POST', { email: `user${i}@example.com`, locale: 'en' })
      );
      expect(okRes.status).toBe(200);
    }

    const throttled = await handleNewsletterRequest(
      makeRequest('POST', { email: 'user6@example.com', locale: 'en' })
    );
    expect(throttled.status).toBe(429);
    expect(throttled.headers.get('retry-after')).toBe('60');
  });

  it('blocks private/loopback webhook SSRF targets', async () => {
    process.env.NEWSLETTER_WEBHOOK_URL = 'http://127.0.0.1:8080/internal';
    const res = await handleNewsletterRequest(
      makeRequest('POST', { email: 'cto@example.com', locale: 'en' })
    );
    expect(res.status).toBe(503);
  });
});
