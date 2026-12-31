'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { COOKIE_CONSENT_EVENT, getMetaPixelId, hasAdvertisingConsent } from '@/lib/consent';
import { loadMetaPixel, stopMetaPixel } from '@/lib/metaPixel';

export default function MetaPixel() {
    const pathname = usePathname();
    const pixelId = getMetaPixelId();

    useEffect(() => {
        if (!pixelId) return;

        function syncPixel() {
            if (hasAdvertisingConsent()) loadMetaPixel(pixelId);
            else stopMetaPixel();
        }

        syncPixel();
        window.addEventListener(COOKIE_CONSENT_EVENT, syncPixel);
        return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncPixel);
    }, [pixelId, pathname]);

    return null;
}
