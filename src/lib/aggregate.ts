export const SOURCES = [
  'tiktok', 'instagram', 'facebook', 'youtube', 'google', 'x',
  'pinterest', 'email', 'direct', 'other',
] as const;
export type Source = (typeof SOURCES)[number];

export function isSource(value: unknown): value is Source {
  return typeof value === 'string' && (SOURCES as readonly string[]).includes(value);
}

function matchHost(host: string, domain: string): boolean {
  return host === domain || host.endsWith('.' + domain);
}

function fromReferrer(referrer: string): Source {
  if (!referrer) return 'direct';
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (matchHost(host, 'tiktok.com')) return 'tiktok';
    if (matchHost(host, 'instagram.com')) return 'instagram';
    if (matchHost(host, 'facebook.com')) return 'facebook';
    if (matchHost(host, 'youtube.com') || matchHost(host, 'youtu.be')) return 'youtube';
    if (/(^|\.)google\.[a-z.]+$/.test(host)) return 'google';
    if (matchHost(host, 'x.com') || matchHost(host, 't.co') || matchHost(host, 'twitter.com')) return 'x';
    if (matchHost(host, 'pinterest.com')) return 'pinterest';
    return 'other';
  } catch {
    return 'direct';
  }
}

// Memory only: no cookies, localStorage, sessionStorage or identifiers.
let landingSource: Source | null = null;

export function getAggregateSource(): Source {
  if (landingSource) return landingSource;
  const params = new URLSearchParams(window.location.search);
  const utm = (params.get('utm_source') || '').trim().toLowerCase();
  if (utm) landingSource = isSource(utm) ? utm : 'other';
  else if (params.has('ttclid')) landingSource = 'tiktok';
  else landingSource = fromReferrer(document.referrer);
  return landingSource;
}

export function sendAggregate(event: 'visit' | 'buy_click', product = ''): void {
  try {
    if (window.location.hostname !== 'thementalsport.com' &&
        window.location.hostname !== 'www.thementalsport.com') return;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.globalPrivacyControl || nav.doNotTrack === '1') return;

    void fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, product, source: getAggregateSource() }),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Counting must never block the page or checkout.
  }
}
