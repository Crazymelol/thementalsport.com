import type { Metadata } from 'next';
import { getArticleBySlug, getAllArticles, pickBook, isSeriesArticle, getSeriesDayNumber } from '@/lib/blog';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import { ArrowLeft, Layers } from 'lucide-react';
import NewsletterInline from '@/components/NewsletterInline';
import BookCTA from '@/components/BookCTA';
import CourseCTA from '@/components/CourseCTA';
import { COURSE_CTA_SLUGS } from '@/data/course';
import ArticleSchema from '@/components/ArticleSchema';
import ArticleFaq from '@/components/ArticleFaq';
import SkoolCommunityCTA from '@/components/SkoolCommunityCTA';
import ResetGuideEndBox from '@/components/ResetGuideEndBox';

// End-of-post offer for these articles only. The footer course card is
// skipped for them so this box is the single offer at the end of the post.
const RESET_GUIDE_END_SLUGS = new Set([
    'flow-state-how-to-enter',
    'novak-djokovic-mental-routine',
    'positive-self-talk-scripts-athletes',
    'what-to-say-after-a-game',
]);

/*
 * Server Component
 */
export const revalidate = 60;
// Static export rejects dynamicParams: true. Every published post is still
// emitted by generateStaticParams; a slug with no article file 404s.
export const dynamicParams = false;

interface PageProps {
    params: Promise<{ slug: string }>;
}

const proseClassName = 'prose prose-zinc prose-lg max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight prose-a:text-zinc-900 prose-a:font-bold prose-a:no-underline hover:prose-a:underline prose-img:rounded-none';

// Drop the course CTA in after the first section so readers see it before
// they bounce, without editing each article's markdown.
function splitAfterFirstSection(content: string): { before: string; after: string } | null {
    const headings = [...content.matchAll(/^## /gm)];
    const cut = headings[1]?.index;
    if (cut == null) return null;
    return {
        before: content.slice(0, cut).trimEnd(),
        after: content.slice(cut),
    };
}

export async function generateStaticParams() {
    const articles = getAllArticles();
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) return {};

    const url = `https://thementalsport.com/blog/${slug}`;
    const keywords = article.keywords?.length ? article.keywords : article.tags;

    return {
        title: article.title,
        description: article.description,
        keywords,
        alternates: { canonical: url },
        openGraph: {
            type: 'article',
            url,
            title: article.title,
            description: article.description,
            publishedTime: article.date,
            modifiedTime: article.date,
            authors: ['Giannis Notaras'],
            tags: article.tags,
            siteName: 'The Mental Sport',
        },
        twitter: {
            card: 'summary_large_image',
            title: article.title,
            description: article.description,
        },
    };
}

export default async function BlogPost({ params }: PageProps) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    const book = pickBook(article.tags);
    const accent = book.palette.primary;
    const seriesDay = isSeriesArticle(article) ? getSeriesDayNumber(article) : null;
    const leadWithCourse = COURSE_CTA_SLUGS.has(article.slug);
    const courseSplit = leadWithCourse ? splitAfterFirstSection(article.content) : null;
    const showResetGuideEnd = RESET_GUIDE_END_SLUGS.has(article.slug);

    return (
        <main className="min-h-screen pt-32 pb-24 bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white">
            <article className="container mx-auto px-6 max-w-3xl">

                <ArticleSchema article={article} />

                <div className="h-1.5 w-20 mb-12" style={{ backgroundColor: accent }}></div>

                {/* Back Link */}
                <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 font-bold uppercase tracking-widest text-xs hover:text-zinc-900 transition-colors mb-12">
                    <ArrowLeft className="w-4 h-4" /> Back to Articles
                </Link>

                {seriesDay && (
                    <Link
                        href="/blog/series/titans-protocol"
                        className="flex w-fit items-center gap-2 mb-8 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest hover:underline"
                        style={{ backgroundColor: `${accent}1A`, color: accent }}
                    >
                        <Layers className="w-3 h-3" /> Titans Protocol Series &middot; Day {seriesDay}
                    </Link>
                )}

                {/* Header */}
                <header className="mb-16 space-y-6">
                    <div className="flex gap-2 mb-4 flex-wrap">
                        {article.tags.map((tag, i) => (
                            <span
                                key={tag}
                                className="px-3 py-1 text-[10px] font-black uppercase tracking-widest"
                                style={i === 0 ? { backgroundColor: `${accent}1A`, color: accent } : { backgroundColor: '#f4f4f5', color: '#52525b' }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[1.1]">
                        {article.title}
                    </h1>
                    <time className="block text-zinc-400 font-medium font-mono text-sm pl-4" style={{ borderLeft: `4px solid ${accent}` }}>
                        PUBLISHED: {article.date}
                    </time>
                </header>

                {/* Content */}
                {courseSplit ? (
                    <>
                        <div className={proseClassName}>
                            <ReactMarkdown>{courseSplit.before}</ReactMarkdown>
                        </div>
                        <CourseCTA prominent />
                        <div className={proseClassName}>
                            <ReactMarkdown>{courseSplit.after}</ReactMarkdown>
                        </div>
                    </>
                ) : (
                    <div className={proseClassName}>
                        <ReactMarkdown>{article.content}</ReactMarkdown>
                    </div>
                )}

                {/* FAQ — visible Q&A that mirrors the FAQPage JSON-LD */}
                <ArticleFaq items={article.faq} accent={accent} />

                {showResetGuideEnd && <ResetGuideEndBox />}

                {/* Footer / CTA */}
                <div className="mt-20 pt-12 border-t border-zinc-200">
                    {!showResetGuideEnd && leadWithCourse && (courseSplit ? <CourseCTA /> : <CourseCTA prominent />)}
                    <BookCTA book={book} />
                    {!showResetGuideEnd && !leadWithCourse && <CourseCTA />}
                    <NewsletterInline formLocation="blog" />
                    <div className="mt-12">
                        <SkoolCommunityCTA location="blog" />
                    </div>
                </div>

            </article>
        </main>
    );
}
