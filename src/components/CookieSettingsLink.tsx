'use client';

import { getMetaPixelId, reopenCookieSettings } from '@/lib/consent';

export default function CookieSettingsLink() {
    if (!getMetaPixelId()) return null;

    return (
        <button
            type="button"
            onClick={reopenCookieSettings}
            className="bg-transparent p-0 font-bold uppercase tracking-widest text-xs hover:text-white transition-colors"
        >
            Cookie settings
        </button>
    );
}
