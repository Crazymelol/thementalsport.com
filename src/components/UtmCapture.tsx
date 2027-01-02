'use client';

import { useEffect } from 'react';
import { COOKIE_CONSENT_EVENT, hasAdvertisingConsent } from '@/lib/consent';
import { captureUtmsFromSearch, clearSessionUtms, persistUtmsAfterConsent } from '@/lib/utm';

export default function UtmCapture() {
    useEffect(() => {
        captureUtmsFromSearch(window.location.search);
        if (hasAdvertisingConsent()) persistUtmsAfterConsent();

        function syncConsent() {
            if (hasAdvertisingConsent()) persistUtmsAfterConsent();
            else clearSessionUtms();
        }

        window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent);
        return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncConsent);
    }, []);

    return null;
}
