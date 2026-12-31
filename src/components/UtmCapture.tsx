'use client';

import { useEffect } from 'react';
import { captureUtmsFromSearch } from '@/lib/utm';

export default function UtmCapture() {
    useEffect(() => {
        captureUtmsFromSearch(window.location.search);
    }, []);

    return null;
}
