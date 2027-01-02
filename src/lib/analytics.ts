import { hasAdvertisingConsent } from '@/lib/consent';

type Gtag = (command: 'event', eventName: string, params?: Record<string, unknown>) => void;

function getGtag(): Gtag | undefined {
    if (typeof window === 'undefined') return undefined;
    if (!hasAdvertisingConsent()) return undefined;
    const candidate = (window as Window & { gtag?: Gtag }).gtag;
    return typeof candidate === 'function' ? candidate : undefined;
}

export function parsePrice(price: string | number): number {
    if (typeof price === 'number') return Number.isFinite(price) ? price : 0;
    const match = price.replace(/,/g, '').match(/\d+(?:\.\d+)?/);
    if (!match) return 0;
    const value = Number(match[0]);
    return Number.isFinite(value) ? value : 0;
}

export type SkoolCommunityLocation = 'home' | 'blog' | 'free_guide' | 'links';

// Click on the free Skool fencing community. `location` is the surface
// (home, blog, free_guide, links), not a promise about the community.
export function trackSkoolJoin(location: SkoolCommunityLocation): void {
    try {
        getGtag()?.('event', 'skool_join_click', { location });
    } catch {
        // A failed analytics call must not block the community link.
    }
}

// GA4 recommended event. `form_location` says which ConvertKit form converted.
// Existing generate_lead / giveaway_entry calls stay where they are.
type LinksClickParams = {
    product: string;
    linkUrl: string;
    outbound: boolean;
};

function linksEventParams({ product, linkUrl, outbound }: LinksClickParams) {
    return {
        product,
        link_location: 'links_page',
        link_label: product,
        link_url: linkUrl,
        outbound,
    };
}

// Click on the Instagram links page. Gumroad buttons use the checkout event.
// Other links on that page use links_click so a free-guide tap is not a purchase.
export function trackLinksCheckout(product: string, linkUrl = ''): void {
    try {
        getGtag()?.('event', 'links_checkout_click', linksEventParams({
            product,
            linkUrl,
            outbound: true,
        }));
    } catch {
        // A failed analytics call must not block the Gumroad tab.
    }
}

export function trackLinksClick(product: string, linkUrl = '', outbound = false): void {
    try {
        getGtag()?.('event', 'links_click', linksEventParams({
            product,
            linkUrl,
            outbound,
        }));
    } catch {
        // A failed analytics call must not block the link.
    }
}

export function trackSignUp(formLocation: string): void {
    try {
        getGtag()?.('event', 'sign_up', {
            method: 'ConvertKit',
            form_location: formLocation,
        });
    } catch {
        // A failed analytics call must not fail the signup.
    }
}

// GA4 recommended event. Name and price are sent both as top-level params and
// inside `items`, which is what GA4 ecommerce reports read.
export function trackBeginCheckout(productName: string, price: string | number): void {
    try {
        const value = parsePrice(price);
        getGtag()?.('event', 'begin_checkout', {
            currency: 'USD',
            value,
            item_name: productName,
            price: value,
            items: [
                {
                    item_name: productName,
                    price: value,
                    quantity: 1,
                },
            ],
        });
    } catch {
        // A failed analytics call must not block the Gumroad tab.
    }
}
