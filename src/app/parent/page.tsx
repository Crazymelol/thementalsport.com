import type { Metadata } from 'next';
import CheatSheetPage from '@/components/CheatSheetPage';

const TITLE = 'What to Say Before, During and After the Game';
const DESCRIPTION = 'A short script for parents of young athletes, in any sport. A one-page sheet of simple sentences.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/parent' },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: 'https://thementalsport.com/parent',
    },
};

export default function ParentPage() {
    return (
        <CheatSheetPage
            sheet={{
                eyebrow: 'Free script · 1 page · PDF',
                title: TITLE,
                subtitle: 'A short script for parents of young athletes, in any sport.',
                bullets: [
                    'Before: "Have fun. I love watching you play." and "Play your game. I\'ll be right here."',
                    'During: cheer effort and teamwork, stay calm, and leave the coaching to the coach',
                    'Right after, win or lose: "I loved watching you play." Then water, food, and space',
                    'In the car, let them lead, and ask what was hard rather than why they did it',
                ],
                pdfPath: '/guides/parent.pdf',
                formLocation: 'parent',
                submitLabel: 'Send me the free script',
                downloadLabel: 'Download the script (PDF)',
            }}
        />
    );
}
