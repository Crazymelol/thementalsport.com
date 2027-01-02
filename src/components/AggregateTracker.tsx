'use client';

import { useEffect } from 'react';
import { sendAggregate } from '@/lib/aggregate';

let landingCounted = false;

export default function AggregateTracker() {
  useEffect(() => {
    if (landingCounted) return;
    landingCounted = true;
    sendAggregate('visit');
  }, []);
  return null;
}
