import Link from 'next/link';
import CookieSettingsLink from '@/components/CookieSettingsLink';

const SKOOL_COMMUNITY_URL = 'https://www.skool.com/the-mental-sport-fencing-8049';

const FOOTER_LINKS = [
    { href: '/start-here', label: 'Start Here' },
    { href: '/blog', label: 'Blog' },
    { href: '/course', label: 'Course' },
    { href: '/about', label: 'About' },
    { href: '/free-guide', label: 'Free Guide' },
    { href: '/books', label: 'Books' },
    { href: '/for-parents', label: 'For Parents' },
    { href: '/for-clubs', label: 'For Clubs' },
    { href: '/quiz', label: 'Quiz' },
    { href: '/links', label: 'Links' },
    { href: '/mental-performance', label: 'By Sport' },
    { href: '/privacy', label: 'Privacy' },
] as const;

export default function Footer() {
    return (
        <footer className="bg-zinc-950 text-zinc-500 py-16 text-center text-sm border-t border-zinc-900">
            <div className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-3 font-bold uppercase tracking-widest text-xs px-6">
                {FOOTER_LINKS.map((item) => (
                    <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
                        {item.label}
                    </Link>
                ))}
                <a
                    href={SKOOL_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                >
                    Skool
                </a>
                <Link href="/sitemap.xml" className="hover:text-white transition-colors">
                    Sitemap
                </Link>
                <CookieSettingsLink />
            </div>
            &copy; 2026 Giannis Notaras. Build The Mindset.
        </footer>
    );
}
