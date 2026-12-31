import Image from 'next/image';
import { COURSE, COURSE_BONUS_NAME, COURSE_LESSON_COUNT } from '@/data/course';
import { offers } from '@/data/offers';
import TrackedLink from '@/components/TrackedLink';

export const metadata = {
    title: 'Links | Giannis Notaras',
    description: 'Free guide: The Reset Between Points. Then the $97 plan or the $297 Mental Performance Protocol.',
};

const plan = offers.find((offer) => offer.id === 'personalised-plan');

export default function LinksPage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center px-4 pt-24 pb-16 font-sans">
            <div className="w-full max-w-md space-y-6">
                <div className="space-y-3 text-center">
                    <div className="w-20 h-20 rounded-full mx-auto border-4 border-amber-400/80 overflow-hidden relative">
                        <Image
                            src="/about/giannis-portrait.png"
                            alt="Giannis Notaras"
                            fill
                            sizes="80px"
                            className="object-cover"
                            priority
                        />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Giannis Notaras</h1>
                        <p className="text-amber-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
                            Fencing coach • The Mental Sport
                        </p>
                    </div>
                </div>

                <div className="space-y-3">
                    <TrackedLink
                        href="/free-guide"
                        product="The Reset Between Points"
                        className="block w-full bg-white text-zinc-900 p-5 text-left"
                    >
                        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-red-600">Free guide</p>
                        <p className="font-black uppercase tracking-tight text-2xl leading-none mt-2">The Reset Between Points</p>
                        <p className="text-zinc-600 text-sm leading-relaxed mt-3">Lost a point? Reset before the next one starts.</p>
                    </TrackedLink>

                    {plan && (
                        <TrackedLink
                            href={plan.checkoutUrl}
                            product={plan.title}
                            price={plan.price}
                            checkout
                            external
                            className="block w-full border border-zinc-700 bg-zinc-900 p-5 text-left"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-400">Personalised plan</p>
                                <p className="text-sm font-black">{plan.price}</p>
                            </div>
                            <p className="font-black uppercase tracking-tight text-xl leading-tight mt-2">{plan.title}</p>
                            <p className="text-zinc-400 text-sm leading-relaxed mt-3">{plan.description}</p>
                            <p className="text-zinc-500 text-xs leading-relaxed mt-2">Includes one free revision if the plan misses your main challenge.</p>
                        </TrackedLink>
                    )}

                    <TrackedLink
                        href="/course"
                        product={COURSE.name}
                        className="block w-full bg-red-600 text-white p-5 text-left"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-red-100">The course</p>
                            <p className="text-sm font-black">${COURSE.price}</p>
                        </div>
                        <p className="font-black uppercase tracking-tight text-xl leading-tight mt-2">{COURSE.name}</p>
                        <p className="text-red-100 text-sm leading-relaxed mt-3">
                            Self-paced. {COURSE_LESSON_COUNT.short} plus one bonus, {COURSE_BONUS_NAME}. Lifetime access. ${COURSE.price}, paid once.
                        </p>
                    </TrackedLink>
                </div>
            </div>
        </main>
    );
}
