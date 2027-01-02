'use client';

import Link from 'next/link';
import CheckoutLink from '@/components/CheckoutLink';

const PLAN_URL =
    'https://notarasio.gumroad.com/l/mzcxp?utm_source=website&utm_medium=upsell&utm_campaign=book_upsell&utm_content=plan97';
const COURSE_URL = '/course?utm_source=website&utm_medium=upsell&utm_campaign=book_upsell&utm_content=course297';

function trackUpsellClick(label: string, url: string) {
    try {
        const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
        gtag?.('event', 'upsell_click', {
            link_label: label,
            link_url: url,
            item_name: label,
        });
    } catch {
        // Analytics must not block the click.
    }
}

export default function CompetitionProtocolUpsell() {
    return (
        <aside className="mt-6 max-w-lg border border-zinc-200 bg-zinc-50 p-5">
            <h2 className="text-lg font-black uppercase tracking-tight text-zinc-900">
                Want something written for your sport?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Your Personalised Mental Performance Plan — $97. Complete a 5-minute intake and I&apos;ll write a 2–3 page PDF within 48 hours. There is no live call. Includes one free revision if the plan misses your main challenge.
            </p>
            <CheckoutLink
                href={PLAN_URL}
                productName="Personalised Mental Performance Plan"
                price="$97"
                className="cta-flip cta-flip-light cta-magnetic mt-4 inline-flex items-center bg-zinc-900 px-5 py-3 text-xs font-black uppercase tracking-widest text-white"
                onClick={() => trackUpsellClick('Get the $97 plan', PLAN_URL)}
            >
                Get the $97 plan
            </CheckoutLink>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                Prefer a full self-paced course? The Mental Performance Protocol — $297: eight video modules plus one bonus.{' '}
                <Link
                    href={COURSE_URL}
                    className="cta-flip cta-magnetic font-bold text-zinc-900 underline hover:text-red-700"
                    onClick={() => trackUpsellClick('See the course', COURSE_URL)}
                >
                    See the course
                </Link>
            </p>
        </aside>
    );
}
