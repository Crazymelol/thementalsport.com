import Link from 'next/link';
import ResetGuideSignupForm from '@/components/ResetGuideSignupForm';

export type CheatSheet = {
    eyebrow: string;
    title: string;
    subtitle: string;
    bullets: string[];
    pdfPath: string;
    formLocation: string;
    submitLabel: string;
    downloadLabel: string;
};

const SUCCESS_LINE =
    'Download it below and keep it somewhere you can find it before the game. It is one page, made to be printed.';

export default function CheatSheetPage({ sheet }: { sheet: CheatSheet }) {
    return (
        <main className="min-h-screen bg-white text-zinc-900">
            <section className="bg-zinc-950 text-white pt-32 pb-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-6">{sheet.eyebrow}</p>
                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
                        {sheet.title}
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed">
                        {sheet.subtitle}
                    </p>
                </div>
            </section>

            <section className="py-16 px-6 bg-zinc-50 border-b border-zinc-200">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Get your free copy</h2>
                        <p className="text-zinc-600 leading-relaxed mb-6">
                            Enter your email and the download appears right here on the page.
                        </p>
                        <ResetGuideSignupForm
                            idPrefix={sheet.formLocation}
                            formLocation={sheet.formLocation}
                            pdfPath={sheet.pdfPath}
                            submitLabel={sheet.submitLabel}
                            downloadLabel={sheet.downloadLabel}
                            successLine={SUCCESS_LINE}
                        />
                    </div>
                    <div>
                        <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-4">What&apos;s inside</h2>
                        <ul className="space-y-4">
                            {sheet.bullets.map((item) => (
                                <li key={item} className="flex gap-4 text-zinc-700 leading-relaxed">
                                    <span className="mt-2 w-2 h-2 bg-zinc-900 flex-shrink-0" aria-hidden="true"></span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="py-16 px-6 border-t border-zinc-200">
                <div className="max-w-4xl mx-auto">
                    <p className="text-zinc-600 leading-relaxed">
                        Also free:{' '}
                        <Link href="/free-guide" className="font-bold text-zinc-900 underline hover:text-zinc-600">
                            The Reset Between Points
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
