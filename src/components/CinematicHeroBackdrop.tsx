'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/**
 * VIDEO SLOT
 * No real athlete or fencing clip is in this repo. The homepage and course
 * heroes therefore use a poster photo with a slow Ken Burns zoom.
 *
 * When Giannis supplies a real clip:
 *   1. Save it as public/hero/giannis-hero.mp4 (muted, short, loopable).
 *   2. Set HERO_VIDEO_SRC below to '/hero/giannis-hero.mp4'.
 * Do not use stock footage or generated people. The video stays off for
 * prefers-reduced-motion and for slow or data-saver connections.
 */
export const HERO_VIDEO_SRC = '';

type NetworkInformation = {
    saveData?: boolean;
    effectiveType?: string;
};

type CinematicHeroBackdropProps = {
    posterSrc: string;
    posterAlt: string;
    objectPosition?: string;
};

function connectionIsSlow(): boolean {
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (!connection) return false;
    if (connection.saveData) return true;
    return connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
}

export default function CinematicHeroBackdrop({
    posterSrc,
    posterAlt,
    objectPosition = 'center',
}: CinematicHeroBackdropProps) {
    const layerRef = useRef<HTMLDivElement>(null);
    const [useVideo, setUseVideo] = useState(false);

    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (HERO_VIDEO_SRC && !reduceMotion && !connectionIsSlow()) {
            setUseVideo(true);
        }
        if (reduceMotion) return;

        let frame = 0;
        const onScroll = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(() => {
                frame = 0;
                const offset = Math.min(window.scrollY, 520) * 0.16;
                if (layerRef.current) {
                    layerRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
                }
            });
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div className="cinematic-hero-media" aria-hidden="true">
            <div ref={layerRef} className="cinematic-hero-parallax">
                <div className="cinematic-hero-kenburns">
                    <Image
                        src={posterSrc}
                        alt={posterAlt}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                        style={{ objectPosition }}
                    />
                </div>
                {useVideo ? (
                    <video
                        className="cinematic-hero-video"
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="none"
                        poster={posterSrc}
                    >
                        <source src={HERO_VIDEO_SRC} type="video/mp4" />
                    </video>
                ) : null}
            </div>
            <div className="cinematic-hero-overlay" />
        </div>
    );
}
