import { z } from 'zod';

const NewsletterPayloadSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  locale: z.enum(['en', 'fr']).default('en'),
  company: z.string().max(120).optional().default(''),
});

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 2048;

const requestLogByIp = new Map<string, number[]>();

export function resetNewsletterRateLimit(): void {
  requestLogByIp.clear();
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  const previous = requestLogByIp.get(ip) ?? [];
  const active = previous.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (active.length >= RATE_MAX_REQUESTS) {
    requestLogByIp.set(ip, active);
    return true;
  }
  active.push(now);
  requestLogByIp.set(ip, active);
  return false;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '::1' ||
      host.startsWith('127.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: HeadersInit
): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  if (extraHeaders) {
    new Headers(extraHeaders).forEach((value, key) => headers.set(key, value));
  }
  return new Response(JSON.stringify(body), { status, headers });
}

export async function handleNewsletterRequest(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, { Allow: 'POST' });
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Unsupported media type' }, 415);
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp, Date.now())) {
    return jsonResponse({ ok: false, error: 'Too many requests' }, 429, { 'Retry-After': '60' });
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Payload too large' }, 413);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const validation = NewsletterPayloadSchema.safeParse(parsedJson);
  if (!validation.success) {
    return jsonResponse({ ok: false, error: 'Invalid email address' }, 400);
  }

  const { email, locale, company } = validation.data;

  // Silent benign acceptance when honeypot field is populated by automated bots
  if (company.trim().length > 0) {
    return jsonResponse({ ok: true, accepted: true }, 200);
  }

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    if (!isSafeWebhookUrl(webhookUrl)) {
      return jsonResponse({ ok: false, error: 'Subscription service unavailable' }, 503);
    }

    try {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          locale,
          source: 'northbound-web',
          subscribedAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!upstream.ok) {
        return jsonResponse({ ok: false, error: 'Unable to complete subscription' }, 502);
      }
    } catch {
      return jsonResponse({ ok: false, error: 'Unable to reach subscription service' }, 502);
    }
  }

  return jsonResponse({ ok: true, accepted: true, locale }, 200);
}

export async function POST(request: Request): Promise<Response> {
  return handleNewsletterRequest(request);
}
