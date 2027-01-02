import { books } from '@/data/books';
import { COURSE } from '@/data/course';
import { offers } from '@/data/offers';
import { isSource } from '@/lib/aggregate';
import { parsePrice } from '@/lib/analytics';

export const runtime = 'nodejs';

const products = new Map<string, number>();
for (const b of books) products.set(b.title, parsePrice(b.price));
for (const o of offers) products.set(o.title, parsePrice(o.price));
products.set(COURSE.name, parsePrice(COURSE.price));

const done = (status = 204) =>
  new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request): Promise<Response> {
  if (process.env.VERCEL_ENV !== 'production') return done();

  const origin = request.headers.get('origin');
  if (origin !== 'https://thementalsport.com' &&
      origin !== 'https://www.thementalsport.com') return done(403);
  if (request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1') return done();

  const ua = request.headers.get('user-agent') || '';
  if (/bot|crawler|spider|headless/i.test(ua)) return done();

  let input: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 1024) return done(413);
    input = JSON.parse(raw);
  } catch {
    return done(400);
  }
  if (!input || typeof input !== 'object') return done(400);

  const body = input as { event?: unknown; source?: unknown; product?: unknown };
  const { event } = body;
  if (event !== 'visit' && event !== 'buy_click') return done(400);
  if (!isSource(body.source)) return done(400);

  let source: string = body.source;
  if ((source === 'direct' || source === 'other') &&
      /musical_ly|bytedancewebview|tiktok/i.test(ua)) source = 'tiktok';

  let field: string;
  if (event === 'visit') {
    field = 'visit|' + source;
  } else {
    if (typeof body.product !== 'string' || !products.has(body.product)) return done(400);
    field = ['buy_click', source, body.product, String(products.get(body.product))].join('|');
  }

  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return done(503);

  const day = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Athens', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
  const key = 'tms:aggregate:' + day;

  try {
    const response = await fetch(url.replace(/\/$/, '') + '/pipeline', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify([
        ['HINCRBY', key, field, 1],
        ['EXPIRE', key, 90 * 24 * 60 * 60],
      ]),
      cache: 'no-store',
    });
    if (!response.ok) return done(503);
    const results = await response.json();
    if (!Array.isArray(results) || results.some((r) => r && r.error)) return done(503);
    return done();
  } catch {
    return done(503);
  }
}
