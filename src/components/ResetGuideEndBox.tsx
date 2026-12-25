import Link from 'next/link';
import { offers } from '@/data/offers';

const plan = offers.find((offer) => offer.id === 'personalised-plan');

export default function ResetGuideEndBox() {
    return (
        <aside className="not-prose mt-16 border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
            <h2 className="text-2xl font-black uppercase tracking-tighter text-zinc-900 leading-tight">
                Want a simple reset for your next mistake?
            </h2>
            <p className="mt-3 text-zinc-600 leading-relaxed max-w-xl">
                Get the free guide, The Reset Between Points. It&apos;s a short routine for athletes in any sport to let go of the last play and focus on the next one.
            </p>
            <Link
                href="/free-guide"
                className="mt-5 inline-flex items-center px-6 py-3 bg-zinc-900 text-white font-black uppercase tracking-widest text-sm hover:bg-black transition-colors"
            >
                Get the free guide
            </Link>
            {plan && (
                <p className="mt-4 text-sm text-zinc-500 leading-relaxed">
                    <a
                        href={plan.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-zinc-900"
                    >
                        Ready to train it properly? See the {plan.price} Personalised Mental Performance Plan
                    </a>
                </p>
            )}
        </aside>
    );
}
