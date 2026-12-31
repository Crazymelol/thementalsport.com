export const COOKIE_CONSENT_KEY = 'tms_cookie_consent';
export const COOKIE_CONSENT_EVENT = 'tms-cookie-consent';
export const COOKIE_SETTINGS_EVENT = 'tms-cookie-settings';

export type CookieConsent = 'accepted' | 'declined';

export function getMetaPixelId(): string {
    return process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? '';
}

export function readCookieConsent(): CookieConsent | null {
    if (typeof window === 'undefined') return null;
    try {
        const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
        return value === 'accepted' || value === 'declined' ? value : null;
    } catch {
        return null;
    }
}

export function writeCookieConsent(value: CookieConsent): void {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
        window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    } catch {
        // A blocked storage write must not break the page.
    }
}

export function hasAdvertisingConsent(): boolean {
    return Boolean(getMetaPixelId()) && readCookieConsent() === 'accepted';
}

export function reopenCookieSettings(): void {
    if (typeof window === 'undefined' || !getMetaPixelId()) return;
    window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
