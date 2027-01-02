'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type RevealProps = {
    children: ReactNode;
    className?: string;
    delayMs?: number;
};

export default function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [phase, setPhase] = useState<'static' | 'wait' | 'in'>('static');

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
            setPhase('in');
            return;
        }

        setPhase('wait');
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setPhase('in');
                observer.disconnect();
            },
            { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const style = {
        '--reveal-delay': `${delayMs}ms`,
    } as CSSProperties;

    return (
        <div
            ref={ref}
            className={`reveal ${phase === 'wait' ? 'reveal-wait' : ''} ${phase === 'in' ? 'reveal-in' : ''} ${className}`.trim()}
            style={style}
        >
            {children}
        </div>
    );
}
