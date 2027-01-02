'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';

export default function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    function canTilt() {
        return (
            window.innerWidth >= 768 &&
            !window.matchMedia('(pointer: coarse)').matches &&
            window.matchMedia('(pointer: fine)').matches &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        );
    }

    function onPointerMove(event: PointerEvent<HTMLDivElement>) {
        const node = ref.current;
        if (!node || !canTilt()) return;
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 16;
        const rotateX = (0.5 - y) * 16;
        node.style.setProperty('--tilt-x', `${Math.max(-8, Math.min(8, rotateX)).toFixed(2)}deg`);
        node.style.setProperty('--tilt-y', `${Math.max(-8, Math.min(8, rotateY)).toFixed(2)}deg`);
        node.style.setProperty('--shine-x', `${(x * 100).toFixed(1)}%`);
        node.style.setProperty('--shine-y', `${(y * 100).toFixed(1)}%`);
        node.classList.add('is-tilting');
    }

    function onPointerLeave() {
        const node = ref.current;
        if (!node) return;
        node.style.setProperty('--tilt-x', '0deg');
        node.style.setProperty('--tilt-y', '0deg');
        node.classList.remove('is-tilting');
    }

    return (
        <div
            ref={ref}
            className={`tilt-card ${className}`.trim()}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
        >
            <div className="tilt-card-inner">{children}</div>
            <span className="tilt-card-shine" aria-hidden="true" />
        </div>
    );
}
