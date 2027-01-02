import { getAggregateSource } from '@/lib/aggregate';
import { hasAdvertisingConsent } from '@/lib/consent';

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
export const UTM_STORAGE_KEY = 'tms_utms';

type UtmMap = Partial<Record<(typeof UTM_KEYS)[number], string>>;

// Kept in module memory until the visitor accepts cookies.
let memoryUtms: UtmMap = {};

function readSessionUtms(): UtmMap {
    if (typeof window === 'undefined') return {};
    try {
        const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw) as UtmMap;
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
        return {};
    }
}

function writeSessionUtms(utms: UtmMap): void {
    if (typeof window === 'undefined') return;
    try {
        window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utms));
    } catch {
        // Storage failures must not block navigation.
    }
}

export function persistUtmsAfterConsent(): void {
    if (typeof window === 'undefined' || !hasAdvertisingConsent()) return;
    const next = { ...readSessionUtms(), ...memoryUtms };
    if (Object.keys(next).length === 0) return;
    memoryUtms = next;
    writeSessionUtms(next);
}

export function clearSessionUtms(): void {
    if (typeof window === 'undefined') return;
    try {
        window.sessionStorage.removeItem(UTM_STORAGE_KEY);
    } catch {
        // Storage failures must not block navigation.
    }
}

export function captureUtmsFromSearch(search: string): void {
    if (typeof window === 'undefined') return;
    try {
        const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
        const next: UtmMap = {};
        for (const key of UTM_KEYS) {
            const value = params.get(key)?.trim();
            if (value) next[key] = value;
        }
        if (Object.keys(next).length === 0) return;
        memoryUtms = { ...memoryUtms, ...next };
        if (hasAdvertisingConsent()) {
            writeSessionUtms({ ...readSessionUtms(), ...memoryUtms });
        }
    } catch {
        // Storage failures must not block navigation.
    }
}

function readStoredUtms(): UtmMap {
    if (typeof window === 'undefined') return {};
    if (hasAdvertisingConsent()) {
        return { ...readSessionUtms(), ...memoryUtms };
    }
    return { ...memoryUtms };
}

export function isGumroadCheckoutUrl(href: string): boolean {
    try {
        const url = new URL(href, 'https://thementalsport.com');
        return url.hostname === 'notarasio.gumroad.com' || url.hostname === 'gumroad.com' || url.hostname === 'www.gumroad.com';
    } catch {
        return href.includes('notarasio.gumroad.com');
    }
}

// Append landing UTMs to a Gumroad checkout URL. Existing query values win.
export function withStoredUtms(href: string): string {
    if (!isGumroadCheckoutUrl(href) || typeof window === 'undefined') return href;
    captureUtmsFromSearch(window.location.search);
    try {
        const url = new URL(href);
        const stored = readStoredUtms();
        for (const key of UTM_KEYS) {
            const value = stored[key];
            if (value && !url.searchParams.has(key)) {
                url.searchParams.set(key, value);
            }
        }
        if (getAggregateSource() === 'tiktok' && !url.searchParams.has('referrer')) {
            url.searchParams.set('referrer', 'https://www.tiktok.com');
        }
        return url.toString();
    } catch {
        return href;
    }
}
