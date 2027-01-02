'use client';

import { useEffect, useRef, useState } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import { COOKIE_CONSENT_EVENT, getMetaPixelId, readCookieConsent } from '@/lib/consent';

export default function ConsentGoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);
  const wasAllowed = useRef(false);

  useEffect(() => {
    function sync() {
      const ok = Boolean(getMetaPixelId()) && readCookieConsent() === 'accepted';
      (window as unknown as Record<string, unknown>)['ga-disable-G-1BMW0D4K52'] = !ok;
      (window as unknown as Record<string, unknown>)['ga-disable-G-LNWFH2JVKV'] = !ok;
      if (!ok && wasAllowed.current) {
        window.location.reload();
        return;
      }
      wasAllowed.current = ok;
      setAllowed(ok);
    }
    sync();
    if (!wasAllowed.current) {
      for (const part of document.cookie.split(';')) {
        const name = part.trim().split('=')[0];
        if (name === '_ga' || name.startsWith('_ga_')) {
          document.cookie = name + '=; Max-Age=0; path=/';
          document.cookie = name + '=; Max-Age=0; path=/; domain=.thementalsport.com';
        }
      }
    }
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
  }, []);

  return allowed ? <GoogleAnalytics gaId="G-1BMW0D4K52" /> : null;
}
