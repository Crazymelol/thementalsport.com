'use client';

import { useEffect, useState } from 'react';
import { COOKIE_SETTINGS_EVENT, getMetaPixelId, readCookieConsent, writeCookieConsent } from '@/lib/consent';

export default function CookieConsentBanner() {
    const pixelId = getMetaPixelId();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!pixelId) return;
        setVisible(readCookieConsent() === null);

        function reopen() {
            setVisible(true);
        }

        window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
        return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
    }, [pixelId]);

    if (!pixelId || !visible) return null;

    function choose(value: 'accepted' | 'declined') {
        writeCookieConsent(value);
        setVisible(false);
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[60] border-t border-zinc-200 bg-white px-4 py-4 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
            <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-relaxed text-zinc-700">
                    We use cookies for analytics and, if you allow it, advertising measurement (Meta Pixel).
                </p>
                <div className="flex shrink-0 gap-3">
                    <button
                        type="button"
                        onClick={() => choose('declined')}
                        className="border border-zinc-300 px-4 py-2 text-xs font-black uppercase tracking-widest text-zinc-700 hover:border-zinc-900"
                    >
                        Decline
                    </button>
                    <button
                        type="button"
                        onClick={() => choose('accepted')}
                        className="bg-zinc-900 px-4 py-2 text-xs font-black uppercase tracking-widest text-white hover:bg-black"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
