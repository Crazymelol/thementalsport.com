import type { Metadata } from 'next';
import CheatSheetPage from '@/components/CheatSheetPage';

const TITLE = '3 Focus Resets for the Middle of a Match';
const DESCRIPTION = 'Quick tools to bring your attention back. A one-page sheet for players and coaches in any sport.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/focus' },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: 'https://thementalsport.com/focus',
    },
};

export default function FocusPage() {
    return (
        <CheatSheetPage
            sheet={{
                eyebrow: 'Free sheet · 1 page · PDF',
                title: TITLE,
                subtitle: 'Quick tools to bring your attention back. For players and coaches in any sport.',
                bullets: [
                    'The Breath: one slow breath in through the nose and a longer breath out',
                    'The Word and Touch: one small action and one word, such as "Next"',
                    'The Next Job: one simple action you control, not the score or the last mistake',
                    'Practise one reset after every mistake in training, not only in matches',
                ],
                pdfPath: '/guides/focus.pdf',
                formLocation: 'focus',
                submitLabel: 'Send me the free sheet',
                downloadLabel: 'Download the sheet (PDF)',
            }}
        />
    );
}
