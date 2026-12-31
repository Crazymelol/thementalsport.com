'use client';

import { useEffect, useState, type ComponentProps, type MouseEvent } from 'react';
import { trackBeginCheckout } from '@/lib/analytics';
import { trackMetaInitiateCheckout } from '@/lib/metaPixel';
import { withStoredUtms } from '@/lib/utm';

type CheckoutLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
    href: string;
    productName: string;
    price: string | number;
};

export default function CheckoutLink({
    href,
    productName,
    price,
    onClick,
    target,
    rel,
    children,
    ...rest
}: CheckoutLinkProps) {
    const [checkoutHref, setCheckoutHref] = useState(href);

    useEffect(() => {
        setCheckoutHref(withStoredUtms(href));
    }, [href]);

    function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        const nextHref = withStoredUtms(href);
        if (nextHref !== checkoutHref) {
            event.currentTarget.href = nextHref;
            setCheckoutHref(nextHref);
        }
        trackBeginCheckout(productName, price);
        trackMetaInitiateCheckout(productName, price);
        onClick?.(event);
    }

    return (
        <a
            {...rest}
            href={checkoutHref}
            target={target ?? '_blank'}
            rel={rel ?? 'noopener noreferrer'}
            onClick={handleClick}
        >
            {children}
        </a>
    );
}
