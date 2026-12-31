'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { trackLinksCheckout, trackLinksClick } from '@/lib/analytics';
import { trackMetaInitiateCheckout } from '@/lib/metaPixel';
import { isGumroadCheckoutUrl, withStoredUtms } from '@/lib/utm';

type TrackedLinkProps = {
    href: string;
    product: string;
    checkout?: boolean;
    price?: string | number;
    external?: boolean;
    className?: string;
    children: ReactNode;
};

export default function TrackedLink({
    href,
    product,
    checkout = false,
    price = '',
    external = false,
    className,
    children,
}: TrackedLinkProps) {
    const [resolvedHref, setResolvedHref] = useState(href);

    useEffect(() => {
        setResolvedHref(checkout || isGumroadCheckoutUrl(href) ? withStoredUtms(href) : href);
    }, [href, checkout]);

    function onClick() {
        const nextHref = checkout || isGumroadCheckoutUrl(href) ? withStoredUtms(href) : href;
        if (checkout) {
            trackLinksCheckout(product, nextHref);
            trackMetaInitiateCheckout(product, price);
        } else {
            trackLinksClick(product, nextHref, external);
        }
    }

    if (external) {
        return (
            <a href={resolvedHref} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
                {children}
            </a>
        );
    }

    return (
        <Link href={resolvedHref} className={className} onClick={onClick}>
            {children}
        </Link>
    );
}
