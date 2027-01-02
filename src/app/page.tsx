import React from 'react';
import { books } from '@/data/books';
import { getAllArticles } from '@/lib/blog';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';
import HeroResetGuide from '@/components/HeroResetGuide';
import { offers } from '@/data/offers';
import CheckoutLink from '@/components/CheckoutLink';
import SkoolCommunityCTA from '@/components/SkoolCommunityCTA';
import { COURSE_PAGE_DRAFT } from '@/data/course';
import CinematicHeroBackdrop from '@/components/CinematicHeroBackdrop';
import Reveal from '@/components/Reveal';
import TrustBadges from '@/components/TrustBadges';
import HeroHeadline from '@/components/HeroHeadline';
import ResetBreath from '@/components/ResetBreath';
import SportMarquee from '@/components/SportMarquee';
import TiltCard from '@/components/TiltCard';


const HOMEPAGE_BOOK_IDS = ['the-competition-protocol', 'mental-blocks', 'confidence-building'];

export default function AuthorHome() {
    // Fetch latest 3 articles
    const latestArticles = getAllArticles().slice(0, 3);
    const homepageBooks = HOMEPAGE_BOOK_IDS
        .map((id) => books.find((b) => b.id === id))
        .filter((b): b is NonNullable<typeof b> => Boolean(b));

    return (
        <main className="min-h-screen bg-white selection:bg-zinc-900 selection:text-white">

            {/* 1. AUTHOR HERO */}
            <section className="cinematic-hero bg-zinc-950 text-white pt-20 pb-24 lg:pt-28 lg:pb-36 relative overflow-hidden">
                <CinematicHeroBackdrop
                    posterSrc="/video/hero-fencing-poster.jpg"
                    posterAlt="Masked sabre fencers in a competition bout"
                    objectPosition="center"
                />

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                        
                        {/* LEFT COLUMN: THE HARD-HITTING COPY & CTAS */}
                        <div className="lg:col-span-7 text-center lg:text-left flex flex-col gap-7">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600/25 via-red-600/15 to-transparent border border-red-500/40 text-red-300 text-xs font-black uppercase tracking-[0.2em] rounded-full shadow-[0_0_20px_rgba(239,68,68,0.2)] max-md:order-1">
                                <Star className="w-3.5 h-3.5 fill-red-400 text-red-400" />
                                <span>Free guide · The Reset Between Points</span>
                            </div>

                            <HeroHeadline
                                className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-semibold uppercase tracking-tighter leading-[0.92] max-md:order-2"
                                lines={[
                                    'Great In Practice.',
                                    <span key="gone" className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 drop-shadow-[0_4px_30px_rgba(239,68,68,0.35)]">
                                        Gone In Games.
                                    </span>,
                                ]}
                            />

                            <p className="text-lg sm:text-xl lg:text-2xl text-zinc-300 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed max-md:order-5">
                                That gap is not talent and it is not effort. It is nervous system regulation—a skill almost nobody trains. Start with the free guide, The Reset Between Points.
                            </p>

                            <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center max-md:order-3 max-md:pt-0">
                                <Link href="/free-guide" className="cta-flip cta-flip-solid cta-magnetic cta-shimmer w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white font-black uppercase tracking-widest text-sm shadow-[0_0_30px_rgba(239,68,68,0.4)] rounded-xl text-center">
                                    Get the free guide →
                                </Link>
                            </div>

                            <div className="max-md:order-4">
                                <ResetBreath />
                            </div>

                            <div className="max-md:order-6">
                                <TrustBadges />
                            </div>

                            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-zinc-400 font-semibold uppercase tracking-wider max-md:order-7">
                                <span>Free Instant PDF Access</span>
                                <span className="text-zinc-600 hidden sm:inline">•</span>
                                <span>No Credit Card Required</span>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: FREE GUIDE COVER */}
                        <div className="lg:col-span-5 flex justify-center items-center">
                            <HeroResetGuide />
                        </div>

                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-600 animate-bounce hidden md:block">
                    <ArrowRight className="w-5 h-5 rotate-90" />
                </div>
            </section>

            <SportMarquee />

            {/* FREE GUIDE: The Reset Between Points */}
            <section className="py-20 bg-zinc-50 border-b border-zinc-200">
                <Reveal className="container mx-auto px-6 max-w-4xl md:flex md:items-center md:justify-between gap-12">
                    <div className="mb-8 md:mb-0">
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400 mb-3">Free guide for coaches, parents and athletes</p>
                        <h2 className="text-3xl md:text-4xl font-black text-zinc-900 uppercase tracking-tighter mb-4">The Reset Between Points</h2>
                        <p className="text-zinc-600 leading-relaxed max-w-xl">
                            A free 11-page guide to the 15-second mental reset that stops one mistake from becoming three. With pages for coaches and parents, and a printable tracker.
                        </p>
                    </div>
                    <Link
                        href="/free-guide"
                        className="cta-flip cta-flip-solid cta-magnetic cta-shimmer inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white font-black uppercase tracking-widest text-sm whitespace-nowrap"
                    >
                        Get the free guide <ArrowRight className="w-4 h-4" />
                    </Link>
                </Reveal>
            </section>

            {/* NEW: LATEST INSIGHTS (Articles) */}
            <section className="py-24 container mx-auto px-6 border-b border-zinc-200">
                <Reveal className="flex items-center justify-between mb-16">
                    <h2 className="text-4xl font-black text-zinc-900 uppercase tracking-tighter">Latest Insights</h2>
                    <div className="hidden md:flex h-px bg-zinc-200 flex-1 ml-12 mr-8"></div>
                    <Link href="/blog" className="text-sm font-bold uppercase tracking-widest hover:text-zinc-600 transition-colors flex items-center gap-2">
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </Reveal>

                <div className="grid md:grid-cols-3 gap-12">
                    {latestArticles.map((article, index) => (
                        <Reveal key={article.slug} delayMs={index * 140}>
                        <Link href={`/blog/${article.slug}`} className="group block space-y-4">
                            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-zinc-400">
                                <span>{article.date.split('T')[0]}</span>
                                <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
                                <span className="text-zinc-900">{article.tags[0]}</span>
                            </div>
                            <h3 className="text-2xl font-black text-zinc-900 leading-tight group-hover:underline decoration-2 underline-offset-4 decoration-zinc-900">
                                {article.title}
                            </h3>
                            <p className="text-zinc-600 leading-relaxed text-sm line-clamp-3">
                                {article.description}
                            </p>
                            <div className="pt-2 text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                                Read More <ArrowRight className="w-3 h-3" />
                            </div>
                        </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* DIRECT SUPPORT OFFERS */}
            <section id="offers" className="py-24 bg-zinc-950 text-white border-y border-zinc-800">
                <div className="container mx-auto px-6 max-w-6xl">
                    <Reveal className="max-w-3xl mb-14">
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-red-400 mb-4">Ready to work on it?</p>
                        <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter leading-none">Choose your next move.</h2>
                        <p className="text-zinc-400 text-lg mt-6 max-w-2xl leading-relaxed">
                            Start with a clear plan or bring one specific performance problem to a focused one-to-one session.
                        </p>
                    </Reveal>
                    <div className="grid md:grid-cols-2 gap-6">
                        {offers.map((offer, index) => (
                            <Reveal key={offer.id} delayMs={index * 100} className="h-full">
                            <div className="border border-zinc-700 p-8 lg:p-10 flex flex-col h-full" style={{ borderTopColor: offer.accent, borderTopWidth: '4px' }}>
                                <p className="text-xs font-black uppercase tracking-[0.25em] text-zinc-500 mb-5">{offer.label}</p>
                                <h3 className="text-2xl lg:text-3xl font-black uppercase tracking-tighter leading-tight">{offer.title}</h3>
                                <p className="text-zinc-400 leading-relaxed mt-5 flex-1">{offer.description}</p>
                                <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-zinc-800">
                                    <span className="text-3xl font-black">{offer.price}</span>
                                    <CheckoutLink href={offer.checkoutUrl} productName={offer.title} price={offer.price} className={`inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 font-black uppercase tracking-widest text-xs ${offer.price === '$97' ? 'cta-flip cta-flip-light cta-magnetic' : 'hover:bg-zinc-200 transition-colors'}`}>
                                        Get started <ArrowRight className="w-4 h-4" />
                                    </CheckoutLink>
                                </div>
                            </div>
                            </Reveal>
                        ))}
                    </div>
                    <p className="text-zinc-600 text-xs uppercase tracking-widest mt-8">Secure checkout powered by Gumroad</p>
                    <div className="flex flex-wrap gap-6 mt-6 text-xs font-black uppercase tracking-widest">
                        <Link href="/course" className="cta-flip text-red-400 hover:text-white transition-colors">See the full course <ArrowRight className="inline w-3 h-3" /></Link>
                        <Link href="/for-parents" className="text-zinc-400 hover:text-white transition-colors">For parents of young athletes <ArrowRight className="inline w-3 h-3" /></Link>
                    </div>
                </div>
            </section>

            {/* 2. BOOK CATALOG */}
            <section id="books" className="py-24 container mx-auto px-6 bg-white">
                <Reveal className="flex items-center justify-between mb-16">
                    <h2 className="text-4xl font-black text-zinc-900 uppercase tracking-tighter">Where To Start</h2>
                    <div className="hidden md:flex h-px bg-zinc-200 flex-1 ml-12 mr-8"></div>
                    <Link href="/books" className="text-sm font-bold uppercase tracking-widest hover:text-zinc-600 transition-colors flex items-center gap-2">
                        View All 8 Books <ArrowRight className="w-4 h-4" />
                    </Link>
                </Reveal>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {homepageBooks.map((book, index) => (
                        <Reveal key={book.id} delayMs={index * 160}>
                        <TiltCard>
                        <Link
                            href={`/book/${book.id}`}
                            style={{ '--accent': book.palette.primary } as React.CSSProperties}
                            className="group block"
                        >
                            <div className="bg-white rounded-none border border-zinc-200 hover:border-[var(--accent)] transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                                <div style={{ backgroundColor: book.palette.primary }} className="h-1.5 w-full"></div>
                                {/* Card Image Area */}
                                <div className="aspect-[3/4] bg-zinc-100 relative flex items-center justify-center p-8 group-hover:bg-zinc-50 transition-colors overflow-hidden border-b border-zinc-100">
                                    <Image
                                        src={book.coverImage}
                                        alt={`${book.title} cover`}
                                        width={300}
                                        height={400}
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                <div className="p-8 space-y-6">
                                    {book.reviews[0] && (
                                        <p className="text-zinc-500 text-sm italic line-clamp-2">&ldquo;{book.reviews[0].quote}&rdquo;</p>
                                    )}
                                    <h3 className="text-2xl font-black text-zinc-900 group-hover:underline decoration-2 underline-offset-4">
                                        {book.title}
                                    </h3>
                                    <p className="text-zinc-600 text-sm line-clamp-3 leading-relaxed">
                                        {book.description}
                                    </p>
                                    <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                                        <span className="text-lg font-black text-zinc-900">{book.price}</span>
                                        <span className="flex items-center gap-2 text-zinc-900 font-bold text-sm uppercase tracking-widest">
                                            View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                        </TiltCard>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Free community. Kept below the hero and the course offer. */}
            <section className="py-16 bg-white border-t border-zinc-200">
                <Reveal className="container mx-auto px-6 max-w-4xl">
                    <SkoolCommunityCTA location="home" />
                </Reveal>
            </section>

            {/* 3. ABOUT AUTHOR */}
            <section id="about" className="py-24 bg-zinc-50 border-t border-zinc-200">
                <div className="container mx-auto px-6">
                    <Reveal className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
                        {/* Image Side - Featured Work */}
                        <div className="aspect-[3/4] bg-zinc-900 rounded-none relative overflow-hidden group shadow-2xl flex items-center justify-center p-12">
                            <Image
                                src="/covers/the-competition-protocol.png?v=3"
                                alt="The Competition Protocol — book by Giannis Notaras"
                                width={800}
                                height={1280}
                                className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-6 left-6 right-6 text-center">
                                <span className="inline-block px-4 py-2 bg-white text-zinc-950 text-xs font-black uppercase tracking-[0.2em]">
                                    Author Of 8 Books
                                </span>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="space-y-8">
                            <h2 className="text-5xl md:text-6xl font-black text-zinc-900 leading-none uppercase tracking-tighter">
                                More than <br /> just a coach.
                            </h2>
                            <div className="w-24 h-2 bg-red-600"></div>
                            <p className="text-xl text-zinc-700 leading-relaxed font-medium border-l-4 border-red-600 pl-6">
                                &quot;My mission isn&apos;t just to help you win a game. It&apos;s to help you dominate the inner battles that define your life.&quot;
                            </p>
                            <p className="text-zinc-600 leading-relaxed text-lg">
                                Giannis Notaras is a dedicated performance expert helping athletes and students overcome the mental hurdles that stand between them and their potential.
                            </p>
                            <p className="text-zinc-600 leading-relaxed text-lg">
                                {COURSE_PAGE_DRAFT.coach.lead}.
                            </p>

                            <div className="pt-6 flex gap-8">
                                <a href="https://www.linkedin.com/in/giannisnotaras/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-950 transition-colors uppercase text-sm font-black tracking-widest">LinkedIn</a>
                                <a href="https://www.instagram.com/giannisnotaras/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-950 transition-colors uppercase text-sm font-black tracking-widest">Instagram</a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

        </main>
    );
}
