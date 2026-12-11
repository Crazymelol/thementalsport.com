import type { Metadata } from 'next';
import CheatSheetPage from '@/components/CheatSheetPage';

const TITLE = 'The Tryout Day Checklist';
const DESCRIPTION = 'Stay calm. Show your best. A one-page checklist for players and parents, any team sport.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/tryouts' },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: 'https://thementalsport.com/tryouts',
    },
};

export default function TryoutsPage() {
    return (
        <CheatSheetPage
            sheet={{
                eyebrow: 'Free checklist · 1 page · PDF',
                title: TITLE,
                subtitle: 'Stay calm. Show your best. For players and parents, any team sport.',
                bullets: [
                    'The night before: pack the bag early, eat a normal dinner, and write one sentence about the player you will be',
                    'During the tryout: hustle, talk, and after a mistake breathe out, say "next," and do the easy thing well',
                    'Listen to the coach and try the correction straight away',
                    'For parents: "I love watching you play. Have fun." Then let go',
                ],
                pdfPath: '/guides/tryouts.pdf',
                formLocation: 'tryouts',
                submitLabel: 'Send me the free checklist',
                downloadLabel: 'Download the checklist (PDF)',
            }}
        />
    );
}
