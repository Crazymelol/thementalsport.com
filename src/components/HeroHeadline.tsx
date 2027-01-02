import type { CSSProperties, ReactNode } from 'react';

export default function HeroHeadline({
    lines,
    className,
}: {
    lines: ReactNode[];
    className: string;
}) {
    return (
        <h1 className={className}>
            {lines.map((line, index) => (
                <span className="hero-line" key={index} style={{ '--line-delay': `${index * 140}ms` } as CSSProperties}>
                    <span className="hero-line-inner">{line}</span>
                </span>
            ))}
        </h1>
    );
}
