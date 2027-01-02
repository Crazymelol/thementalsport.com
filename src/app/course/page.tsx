import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Lock, Award } from 'lucide-react';
import { Metadata } from 'next';
import CheckoutLink from '@/components/CheckoutLink';
import { COURSE, COURSE_LESSON_COUNT, COURSE_PAGE_DRAFT, COURSE_SAMPLE_LESSON } from '@/data/course';
import CinematicHeroBackdrop from '@/components/CinematicHeroBackdrop';
import Reveal from '@/components/Reveal';
import TrustBadges from '@/components/TrustBadges';
import HeroHeadline from '@/components/HeroHeadline';
import SportMarquee from '@/components/SportMarquee';
import TiltCard from '@/components/TiltCard';

export const metadata: Metadata = {
    title: 'The Mental Performance Protocol | 8-Module Course',
    description: 'A self-paced course for competitive athletes, including fencers. 8 modules, about 2 hours 50 minutes. Lifetime access. $297, paid once.',
    keywords: ['mental performance course', 'sports psychology course', 'mental toughness training', 'athlete mindset course'],
    openGraph: {
        title: 'The Mental Performance Protocol — 8-Module Online Course',
        description: 'Train the mental side of competition. Self-paced, 8 modules, about 2 hours 50 minutes. Lifetime access. $297, paid once.',
        type: 'website',
    },
};

const modules = [
    { num: 1, title: 'Foundation: The Inner Game' },
    { num: 2, title: 'The Competition Protocol (T-Minus 7)' },
    { num: 3, title: 'Resilient Confidence' },
    { num: 4, title: 'Visualizing Disaster (and recovering)' },
    { num: 5, title: 'Breath, Rituals, and Flow Triggers' },
    { num: 6, title: 'The Physiology Layer' },
    { num: 7, title: 'Mental Toughness in Real Time' },
    { num: 8, title: 'Mastery & Mentorship' },
];

const purchaseLabel = `Get the Course — $${COURSE.price}`;

const included = [
    'The Mental Performance Protocol',
    ...COURSE_PAGE_DRAFT.bonuses,
    COURSE_LESSON_COUNT.full,
    'Self-paced',
    'Lifetime access',
    `$${COURSE.price}, paid once`,
];

const sampleLessonSrc = `https://www.youtube.com/embed/${COURSE_SAMPLE_LESSON.youtubeId}?start=${COURSE_SAMPLE_LESSON.startSeconds}&end=${COURSE_SAMPLE_LESSON.endSeconds}&rel=0`;

const purchaseFacts = [
    '8 video modules (about 2 hours 50 minutes) plus one bonus, The 48-Day Mental Performance Protocol.',
    'Self-paced, with lifetime access — $297 paid once, no subscription.',
    'What it takes: a few minutes of practice on most days. The course gives you the tools, and you do the training.',
];

export default function CoursePage() {
    return (
        <main className="min-h-screen bg-white">
            <section className="cinematic-hero cinematic-hero-course bg-zinc-950 text-white py-16 lg:py-28 relative overflow-hidden">
                <CinematicHeroBackdrop
                    posterSrc="/hero/giannis-fencing.jpg"
                    posterAlt=""
                    objectPosition="center"
                    enableVideo={false}
                />
                <div className="container mx-auto px-6 max-w-5xl text-center space-y-6 relative z-10">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-red-400">{COURSE.name}</p>
                    <HeroHeadline
                        className="text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-tighter leading-none"
                        lines={[
                            'Train the mental side',
                            <span key="competition" className="text-red-500">of competition</span>,
                        ]}
                    />
                    <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                        A self-paced course for competitive athletes, including fencers. {COURSE_LESSON_COUNT.full}. Lifetime access. ${COURSE.price}, paid once.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <CheckoutLink href={COURSE.checkoutUrl} productName={COURSE.name} price={COURSE.price} className="cta-flip cta-flip-solid cta-magnetic px-10 py-5 bg-red-600 text-white font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                            {purchaseLabel} <ArrowRight className="w-4 h-4" />
                        </CheckoutLink>
                        <a href="#curriculum" className="cta-flip cta-flip-outline px-10 py-5 border-2 border-zinc-700 text-white font-black uppercase tracking-widest text-sm">
                            See What&apos;s Inside
                        </a>
                    </div>
                    <TrustBadges align="center" />
                    <p className="text-zinc-500 text-sm pt-2">Lifetime access</p>
                </div>
            </section>

            <SportMarquee />

            <section className="py-12 sm:py-16 bg-zinc-50 border-b border-zinc-200">
                <Reveal className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 uppercase tracking-tighter mb-6">
                        {COURSE_PAGE_DRAFT.coach.heading}
                    </h2>
                    <div className="space-y-4">
                        <p className="text-lg sm:text-xl text-zinc-900 font-medium leading-relaxed">
                            {COURSE_PAGE_DRAFT.coach.lead}
                        </p>
                        <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
                            {COURSE_PAGE_DRAFT.coach.support}
                        </p>
                    </div>
                </Reveal>
            </section>

            <section className="py-16 sm:py-24 container mx-auto px-6 max-w-5xl">
                <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 uppercase tracking-tighter text-center mb-6">
                    For competitive athletes
                </h2>
                <p className="text-center text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto mb-12 sm:mb-16">
                    Including fencing. The course is the eight modules below, taken at your own pace.
                </p>
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                    {[
                        'You compete and want to practice the mental side as well as the physical side',
                        'You fence, or you compete in another sport',
                        'You want the eight modules listed on this page',
                        'You will go through them on your own schedule',
                    ].map((item, i) => (
                        <Reveal key={item} delayMs={i * 80} className="flex gap-4 items-start">
                            <CheckCircle2 className="w-6 h-6 text-red-600 shrink-0 mt-1" />
                            <p className="text-base sm:text-lg text-zinc-700 font-medium">{item}</p>
                        </Reveal>
                    ))}
                </div>
                </Reveal>
            </section>

            <section id="curriculum" className="py-16 sm:py-24 bg-zinc-50 border-y border-zinc-200">
                <div className="container mx-auto px-6 max-w-5xl">
                    <Reveal className="text-center mb-12 sm:mb-16">
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-4">The Curriculum</p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tighter">
                            {COURSE_LESSON_COUNT.full}
                        </h2>
                        <p className="text-zinc-600 text-base sm:text-lg mt-4">Self-paced. Lifetime access. Progress at your own speed.</p>
                    </Reveal>
                    <div className="space-y-4">
                        {modules.map((m, index) => (
                            <Reveal key={m.num} delayMs={index * 110}>
                            <TiltCard>
                            <div className="bg-white p-5 sm:p-6 border border-zinc-200 hover:border-zinc-900 transition-all flex items-center gap-4 sm:gap-6">
                                <div className="text-3xl sm:text-4xl font-black text-zinc-200">{String(m.num).padStart(2, '0')}</div>
                                <h3 className="flex-1 text-lg sm:text-xl font-black text-zinc-900 uppercase tracking-tight">{m.title}</h3>
                                <Lock className="w-5 h-5 text-zinc-300 shrink-0" />
                            </div>
                            </TiltCard>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-24 container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-10 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 uppercase tracking-tighter">
                        Watch a 2-minute lesson before you decide
                    </h2>
                    <p className="text-zinc-600 text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                        This short clip is taken from Module 1, Foundation: The Inner Game. See how I teach before you enroll.
                    </p>
                </div>
                <div className="aspect-video w-full bg-zinc-950 border border-zinc-200">
                    <iframe
                        width="100%"
                        height="100%"
                        src={sampleLessonSrc}
                        title="Sample lesson from Module 1, Foundation: The Inner Game"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full"
                    />
                </div>
            </section>

            <section className="py-16 sm:py-24 container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12 sm:mb-16">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-red-600 mb-4">Here&apos;s Everything You Get</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 uppercase tracking-tighter">The Complete System</h2>
                </div>
                <div className="space-y-3">
                    <div className="bg-zinc-950 text-white p-5 sm:p-6 flex items-center gap-3 border-l-4 border-red-600">
                        <Award className="w-5 h-5 text-red-500 shrink-0" />
                        <p className="font-bold text-sm md:text-base">{COURSE.name}</p>
                    </div>
                    {COURSE_PAGE_DRAFT.bonuses.map((title) => (
                        <div key={title} className="bg-zinc-900 text-white p-5 flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0" />
                            <p className="font-bold text-sm md:text-base">{title}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <p className="text-zinc-900 text-2xl font-black uppercase tracking-tight">The course: <span className="text-red-600">${COURSE.price}</span></p>
                    <CheckoutLink href={COURSE.checkoutUrl} productName={COURSE.name} price={COURSE.price} className="cta-flip cta-flip-solid mt-8 inline-flex items-center gap-2 px-10 py-5 bg-red-600 text-white font-black uppercase tracking-widest text-sm">
                        {purchaseLabel} <ArrowRight className="w-4 h-4" />
                    </CheckoutLink>
                    <p className="text-zinc-400 text-xs mt-4">Lifetime access</p>
                </div>
            </section>

            <section className="py-16 sm:py-24 bg-zinc-50 border-y border-zinc-200">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 uppercase tracking-tighter mb-8">
                        Know exactly what you&apos;re buying before you pay
                    </h2>
                    <ul className="space-y-4">
                        {purchaseFacts.map((fact) => (
                            <li key={fact} className="flex gap-4 items-start">
                                <CheckCircle2 className="w-6 h-6 text-red-600 shrink-0 mt-1" />
                                <p className="text-base sm:text-lg text-zinc-700 font-medium leading-relaxed">{fact}</p>
                            </li>
                        ))}
                        <li className="flex gap-4 items-start">
                            <CheckCircle2 className="w-6 h-6 text-red-600 shrink-0 mt-1" />
                            <p className="text-base sm:text-lg text-zinc-700 font-medium leading-relaxed">
                                Not sure yet? Start with the free guide at{' '}
                                <Link href="/free-guide" className="underline hover:text-zinc-950">/free-guide</Link>.
                            </p>
                        </li>
                    </ul>
                </div>
            </section>

            <section className="py-16 sm:py-24 bg-zinc-950 text-white">
                <div className="container mx-auto px-6 max-w-xl">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter">Enroll Today</h2>
                    </div>
                    <div className="p-6 sm:p-8 border-2 border-red-600 bg-red-950/20 flex flex-col">
                        <h3 className="text-2xl font-black uppercase tracking-tighter">One-time payment</h3>
                        <div className="text-5xl font-black mb-6 mt-4">${COURSE.price}</div>
                        <ul className="space-y-3 mb-8 flex-1">
                            {included.map((f) => (
                                <li key={f} className="flex gap-2 text-zinc-300 text-sm">
                                    <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> {f}
                                </li>
                            ))}
                        </ul>
                        <CheckoutLink href={COURSE.checkoutUrl} productName={COURSE.name} price={COURSE.price} className="cta-flip cta-flip-solid w-full py-4 text-center font-black uppercase tracking-widest text-sm bg-red-600 text-white">
                            {purchaseLabel}
                        </CheckoutLink>
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-24 bg-zinc-950 text-white text-center">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-6">
                        {COURSE.name}
                    </h2>
                    <p className="text-lg sm:text-xl text-zinc-400 mb-10">
                        Self-paced. {COURSE_LESSON_COUNT.full}. Lifetime access. ${COURSE.price}, paid once.
                    </p>
                    <CheckoutLink href={COURSE.checkoutUrl} productName={COURSE.name} price={COURSE.price} className="cta-flip cta-flip-solid inline-flex items-center justify-center gap-2 px-10 sm:px-12 py-5 sm:py-6 bg-red-600 text-white font-black uppercase tracking-widest text-sm sm:text-base">
                        {purchaseLabel} <ArrowRight className="w-5 h-5" />
                    </CheckoutLink>
                    <p className="text-zinc-500 text-sm mt-6">Lifetime access</p>
                </div>
            </section>

        </main>
    );
}
