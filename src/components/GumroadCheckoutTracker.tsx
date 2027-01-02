'use client';

import { useEffect } from 'react';
import { gumroadCheckoutProduct } from '@/lib/gumroadCheckout';
import { trackMetaInitiateCheckout } from '@/lib/metaPixel';
import { sendAggregate } from '@/lib/aggregate';

const SAME_TAB_DELAY_MS = 300;

export default function GumroadCheckoutTracker() {
    useEffect(() => {
        function onClick(event: MouseEvent) {
            if (event.defaultPrevented || event.button !== 0) return;
            const target = event.target;
            if (!(target instanceof Element)) return;
            const link = target.closest('a');
            if (!link?.href) return;

            const product = gumroadCheckoutProduct(link.href);
            if (!product) return;

            sendAggregate('buy_click', product.name);
            trackMetaInitiateCheckout(product.name, product.price);

            const sameTab = !link.target || link.target === '_self';
            if (!sameTab || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            event.preventDefault();
            window.setTimeout(() => {
                window.location.href = link.href;
            }, SAME_TAB_DELAY_MS);
        }

        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, []);

    return null;
}
