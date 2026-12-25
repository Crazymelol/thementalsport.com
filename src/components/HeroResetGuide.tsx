import Image from 'next/image';

export default function HeroResetGuide() {
    return (
        <div className="relative w-full max-w-md mx-auto py-6 lg:py-0 select-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-80 sm:h-80 bg-amber-500/15 rounded-full blur-[90px] pointer-events-none"></div>

            <div className="relative flex items-center justify-center min-h-[420px]">
                <div
                    className="relative w-[240px] sm:w-[280px] aspect-[1/1.42] rounded-sm overflow-hidden border border-white/15 bg-[#0b1b33] shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
                    style={{ transform: 'rotate(-4deg)' }}
                >
                    <Image
                        src="/guides/the-reset-between-points-cover.png"
                        alt="The Reset Between Points free guide cover"
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 640px) 240px, 280px"
                    />
                </div>
            </div>
        </div>
    );
}
