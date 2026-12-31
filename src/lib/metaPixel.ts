import { parsePrice } from '@/lib/analytics';
import { hasAdvertisingConsent } from '@/lib/consent';

type Fbq = {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    loaded: boolean;
    version: string;
    push: Fbq;
    __tmsGuarded?: boolean;
};

declare global {
    interface Window {
        fbq?: Fbq;
        _fbq?: Fbq;
    }
}

function guardFbq(): void {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
    const current = window.fbq;
    if (current.__tmsGuarded) return;

    const guarded = function (...args: unknown[]) {
        if (!hasAdvertisingConsent()) return;
        current(...args);
    } as Fbq;
    guarded.queue = current.queue ?? [];
    guarded.loaded = current.loaded;
    guarded.version = current.version ?? '2.0';
    guarded.push = guarded;
    guarded.callMethod = current.callMethod;
    guarded.__tmsGuarded = true;
    window.fbq = guarded;
    window._fbq = guarded;
}

function callFbq(...args: unknown[]): void {
    if (!hasAdvertisingConsent() || typeof window.fbq !== 'function') return;
    window.fbq(...args);
}

export function stopMetaPixel(): void {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
    if (Array.isArray(window.fbq.queue)) window.fbq.queue.length = 0;
    guardFbq();
}

export function loadMetaPixel(pixelId: string): void {
    if (typeof window === 'undefined' || !pixelId || !hasAdvertisingConsent()) return;
    if (window.fbq) {
        guardFbq();
        callFbq('track', 'PageView');
        return;
    }

    const fbq = function (...args: unknown[]) {
        if (!hasAdvertisingConsent()) return;
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
    } as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.addEventListener('load', () => {
        if (hasAdvertisingConsent()) guardFbq();
        else stopMetaPixel();
    });
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);

    callFbq('init', pixelId);
    callFbq('track', 'PageView');
}

export function trackMetaInitiateCheckout(productName: string, price: string | number): void {
    try {
        callFbq('track', 'InitiateCheckout', {
            value: parsePrice(price),
            currency: 'USD',
            content_name: productName,
        });
    } catch {
        // A failed pixel call must not block checkout.
    }
}
