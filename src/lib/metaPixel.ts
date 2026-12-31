import { parsePrice } from '@/lib/analytics';
import { hasAdvertisingConsent } from '@/lib/consent';

type Fbq = {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    loaded: boolean;
    version: string;
    push: Fbq;
};

declare global {
    interface Window {
        fbq?: Fbq;
        _fbq?: Fbq;
    }
}

export function loadMetaPixel(pixelId: string): void {
    if (typeof window === 'undefined' || !pixelId || !hasAdvertisingConsent()) return;
    if (window.fbq) {
        window.fbq('track', 'PageView');
        return;
    }

    const fbq = function (...args: unknown[]) {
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
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
}

export function trackMetaInitiateCheckout(productName: string, price: string | number): void {
    try {
        if (!hasAdvertisingConsent() || typeof window.fbq !== 'function') return;
        window.fbq('track', 'InitiateCheckout', {
            value: parsePrice(price),
            currency: 'USD',
            content_name: productName,
        });
    } catch {
        // A failed pixel call must not block checkout.
    }
}
