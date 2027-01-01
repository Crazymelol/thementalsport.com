import { books } from '@/data/books';
import { COURSE } from '@/data/course';
import { offers } from '@/data/offers';

export type GumroadCheckoutProduct = {
    name: string;
    price: string | number;
};

function checkoutSlug(href: string): string | null {
    try {
        const url = new URL(href, 'https://thementalsport.com');
        if (url.hostname !== 'notarasio.gumroad.com' && url.hostname !== 'gumroad.com' && url.hostname !== 'www.gumroad.com') {
            return null;
        }
        const parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] !== 'l' || !parts[1]) return null;
        return parts[1];
    } catch {
        const match = href.match(/\/l\/([a-z0-9]+)/i);
        return match?.[1] ?? null;
    }
}

export function gumroadCheckoutProduct(href: string): GumroadCheckoutProduct | null {
    const slug = checkoutSlug(href);
    if (!slug) return null;

    const book = books.find((item) => item.checkoutUrl?.includes(`/l/${slug}`));
    if (book) return { name: book.title, price: book.price };

    const offer = offers.find((item) => item.checkoutUrl.includes(`/l/${slug}`));
    if (offer) return { name: offer.title, price: offer.price };

    if (COURSE.checkoutUrl.includes(`/l/${slug}`)) {
        return { name: COURSE.name, price: COURSE.price };
    }

    return null;
}
