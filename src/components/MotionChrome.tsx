'use client';

import { useEffect, useRef } from 'react';

export default function MotionChrome() {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const mobileOrCoarse =
            window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
        const finePointer = window.matchMedia('(pointer: fine)').matches && !mobileOrCoarse;

        let frame = 0;
        const updateProgress = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
            if (barRef.current) {
                barRef.current.style.transform = `scaleX(${progress})`;
            }
        };
        const onScroll = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(updateProgress);
        };
        updateProgress();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        const magnets = Array.from(document.querySelectorAll<HTMLElement>('.cta-magnetic'));
        const cleanups: Array<() => void> = [];

        if (!reduceMotion && finePointer) {
            for (const magnet of magnets) {
                const onMove = (event: PointerEvent) => {
                    const rect = magnet.getBoundingClientRect();
                    const dx = event.clientX - (rect.left + rect.width / 2);
                    const dy = event.clientY - (rect.top + rect.height / 2);
                    const x = Math.max(-10, Math.min(10, dx * 0.18));
                    const y = Math.max(-8, Math.min(8, dy * 0.18));
                    magnet.style.transform = `translate3d(${x}px, ${y}px, 0)`;
                };
                const onLeave = () => {
                    magnet.style.transform = 'translate3d(0, 0, 0)';
                };
                magnet.addEventListener('pointermove', onMove);
                magnet.addEventListener('pointerleave', onLeave);
                cleanups.push(() => {
                    magnet.removeEventListener('pointermove', onMove);
                    magnet.removeEventListener('pointerleave', onLeave);
                    magnet.style.transform = '';
                });
            }
        }

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) window.cancelAnimationFrame(frame);
            cleanups.forEach((cleanup) => cleanup());
        };
    }, []);

    return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
