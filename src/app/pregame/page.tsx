import type { Metadata } from 'next';
import CheatSheetPage from '@/components/CheatSheetPage';

const TITLE = 'The 5-Minute Pre-Game Routine';
const DESCRIPTION = 'A calm, repeatable way to get ready. A one-page routine for players and coaches in any sport.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/pregame' },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: 'https://thementalsport.com/pregame',
    },
};

export default function PregamePage() {
    return (
        <CheatSheetPage
            sheet={{
                eyebrow: 'Free routine · 1 page · PDF',
                title: TITLE,
                subtitle: 'A calm, repeatable way to get ready. For players and coaches in any sport.',
                bullets: [
                    'Arrive and settle: notice three things you can see and two you can hear',
                    'Breathe in for about four seconds and out for about six, then picture the first few minutes',
                    'Choose one cue about what you will do, then wake the body and walk on with your head up',
                    'For coaches: one quiet minute, and one question: "What is your cue today?"',
                ],
                pdfPath: '/guides/pregame.pdf',
                formLocation: 'pregame',
                submitLabel: 'Send me the free routine',
                downloadLabel: 'Download the routine (PDF)',
            }}
        />
    );
}
