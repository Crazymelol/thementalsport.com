import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Users, Award, Target } from 'lucide-react';
import { getAllArticles } from '@/lib/blog';
import { COURSE_PAGE_DRAFT } from '@/data/course';

export const metadata: Metadata = {
    title: 'About | Mental Performance Expert & Author',
    description: 'Giannis Notaras is a mental performance expert and author of 8 books on sports psychology, peak performance, and athletic mindset. Founder of The Mental Sport.',
    keywords: ['Giannis Notaras', 'mental performance coach', 'sports psychology author', 'peak performance expert', 'The Mental Sport'],
    openGraph: {
        title: 'About Giannis Notaras | Mental Performance Expert',
        description: 'Author of 8 books on sports psychology and mental performance. Founder of The Mental Sport.',
        type: 'profile',
    },
};

const books = [
    { title: 'The Competition Protocol', desc: 'For athletes who train well and tighten up on the day' },
    { title: 'Overcoming Mental Blocks', desc: 'Great in practice, terrible in games' },
    { title: 'Unbreakable', desc: 'For the child who falls apart after one mistake' },
    { title: 'Confidence Building', desc: 'For the athlete whose confidence disappears when it counts' },
    { title: 'Resilient Confidence', desc: 'Confidence that does not vanish after a loss' },
    { title: 'Nurturing Self-Worth', desc: 'For the parent whose kid is far too hard on himself' },
    { title: 'Physiological Performance', desc: 'Why you fade when it matters, and how to stop it' },
    { title: 'ADHD Athletes Edge', desc: 'For the athlete whose brain will not switch off' },
];

export default function AboutPage() {
    const articleCount = getAllArticles().length;
    const stats = [
        { label: 'Books Published', value: '8' },
        { label: 'Articles Written', value: String(articleCount) },
        { label: 'Sports Covered', value: '10+' },
        { label: 'Years Researching', value: '7+' },
    ];
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Giannis Notaras',
        jobTitle: 'Mental Performance Expert & Author',
        description: 'Mental performance expert and author of 8 books on sports psychology and peak performance. Founder of The Mental Sport.',
        url: 'https://thementalsport.com/about',
        sameAs: ['https://thementalsport.com'],
        knowsAbout: ['Sports Psychology', 'Mental Performance', 'Peak Performance', 'Athletic Mindset', 'Mental Toughness', 'Sports Science'],
        author: books.map(b => ({ '@type': 'Book', name: b.title })),
    };

    return (
        <main className="min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

            {/* HERO */}
            <section className="bg-zinc-950 text-white pt-32 pb-24">
                <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-6">The Mental Sport</p>
                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-8">
                            Giannis<br />Notaras
                        </h1>
                        <p className="text-xl text-zinc-400 leading-relaxed">
                            Fencing coach and mental performance author. I write about the
                            part of sport that decides results and almost nobody trains:
                            what happens between your ears when it counts.
                            {' '}{COURSE_PAGE_DRAFT.coach.lead}.
                        </p>
                    </div>
                    <div className="relative aspect-[4/5] w-full">
                        <Image
                            src="/about/giannis-portrait.png"
                            alt="Giannis Notaras coaching in Greek national team kit"
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* ON THE PISTE — credibility, shown not claimed */}
            <section className="bg-zinc-900 text-white py-20 border-b border-zinc-800">
                <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
                    <div className="relative aspect-[4/5] w-full">
                        <Image
                            src="/about/giannis-fencing.png"
                            alt="Giannis Notaras in fencing kit with sabre and mask"
                            fill
                            sizes="(max-width: 768px) 100vw, 35vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="space-y-5">
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-red-500">Still Competing</p>
                        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none">
                            I Coach It Because<br />I Live It
                        </h2>
                        <p className="text-zinc-400 text-lg leading-relaxed">
                            Everything I write comes from the piste, not a textbook. I know
                            what it feels like to have a plan fall apart in the last three
                            touches, because it has happened to me. The protocols in these
                            books are the ones I actually use.
                        </p>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="py-12 bg-zinc-50 border-b border-zinc-200">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map(s => (
                            <div key={s.label} className="text-center">
                                <div className="text-4xl font-black text-zinc-900 mb-1">{s.value}</div>
                                <div className="text-xs font-black uppercase tracking-widest text-zinc-500">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* STORY */}
            <section className="py-20 border-b border-zinc-100">
                <div className="container mx-auto px-6 max-w-3xl">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-8 h-px bg-zinc-900"></div>
                        <p className="text-xs font-black uppercase tracking-widest text-zinc-500">The Story</p>
                    </div>

                    <div className="prose prose-zinc prose-lg max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter">
                        <p>
                            I got interested in mental performance the same way most people do — I watched it fail.
                        </p>
                        <p>
                            Athletes who trained harder than anyone I'd seen, who had the physical capacity to compete at the highest levels, who would show up in practice performing brilliantly — and then collapse under competition pressure. Not from lack of effort. Not from lack of talent. From a mental game that had never been trained.
                        </p>
                        <p>
                            The physical preparation science is mature. Periodization, nutrition, recovery — decades of research and refined best practices. But the mental side? Most athletes get "be confident" and "believe in yourself." Generic advice that dissolves the moment pressure arrives.
                        </p>
                        <p>
                            I spent years studying the research — sports psychology, neuroscience, cognitive behavioral therapy, the documented practices of elite athletes — and distilling it into systems that actually work in the field. Not in a laboratory. In competition, under real pressure, with real stakes.
                        </p>
                        <p>
                            That research became <strong>The Mental Sport</strong>: a platform, a library of books, and a course built around one core principle — the mental game is a skill, and skills are trained, not inherited.
                        </p>
                        <p>
                            The athletes I work with and write for aren't lacking talent or work ethic. They're lacking a system. That's what I build.
                        </p>
                    </div>
                </div>
            </section>

            {/* METHODOLOGY */}
            <section className="py-20 bg-zinc-50 border-b border-zinc-200">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-12">The Methodology</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: Target,
                                title: 'Evidence-Based',
                                desc: 'Every technique in The Mental Sport library is grounded in peer-reviewed sports psychology and neuroscience research — not folklore, anecdote, or motivational intuition.',
                            },
                            {
                                icon: Award,
                                title: 'Sport-Specific',
                                desc: 'Generic mental performance advice fails because every sport has unique psychological demands. The methodology adapts to the specific pressures of each competitive context.',
                            },
                            {
                                icon: Users,
                                title: 'Athlete-First',
                                desc: 'Written by someone who studies athletes for athletes. Not for executives, life-coaches, or general audiences. Every framework is designed for competitive sporting contexts.',
                            },
                            {
                                icon: BookOpen,
                                title: 'Systematized',
                                desc: 'Mental skills developed through structured systems outperform those developed through inspiration or willpower. Every tool in the library has a specific application protocol.',
                            },
                        ].map(item => (
                            <div key={item.title} className="border border-zinc-200 bg-white p-8">
                                <item.icon className="w-8 h-8 text-zinc-900 mb-4" />
                                <h3 className="font-black uppercase tracking-tight text-lg mb-3">{item.title}</h3>
                                <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BOOKS */}
            <section className="py-20 border-b border-zinc-100">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">The Library</h2>
                        <Link href="/books" className="text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:underline">
                            All Books <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {books.map((b, i) => (
                            <div key={i} className="flex items-start gap-4 p-4 border border-zinc-100 hover:border-zinc-300 transition-colors">
                                <div className="w-8 h-8 bg-zinc-900 text-white flex items-center justify-center text-xs font-black flex-shrink-0">
                                    {String(i + 1).padStart(2, '0')}
                                </div>
                                <div>
                                    <div className="font-black uppercase tracking-tight text-sm">{b.title}</div>
                                    <div className="text-zinc-500 text-xs mt-1">{b.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-zinc-950 text-white">
                <div className="container mx-auto px-6 max-w-3xl text-center">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6">Start Here</h2>
                    <p className="text-zinc-400 mb-10 text-lg">
                        New to The Mental Sport? Start with the free guide, The Reset Between Points.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/free-guide" className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-white text-zinc-950 font-black uppercase tracking-widest text-sm hover:bg-zinc-200 transition-colors">
                            Get the free guide <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link href="/books" className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-zinc-700 text-white font-black uppercase tracking-widest text-sm hover:border-white transition-colors">
                            Browse Books
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
