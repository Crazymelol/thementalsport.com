const BADGES = ['7x best-selling author', 'Elite fencing coach'] as const;

export default function TrustBadges({ align = 'start' }: { align?: 'start' | 'center' }) {
    return (
        <ul className={`trust-badges ${align === 'center' ? 'trust-badges-center' : ''}`}>
            {BADGES.map((label) => (
                <li key={label}>{label}</li>
            ))}
        </ul>
    );
}
