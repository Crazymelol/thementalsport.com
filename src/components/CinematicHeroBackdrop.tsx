'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/**
 * VIDEO SLOT
 * Real footage from Giannis: a masked competition sabre bout.
 * Files:
 *   public/video/hero-fencing.webm
 *   public/video/hero-fencing.mp4
 *   public/video/hero-fencing-poster.jpg
 * The poster stays up for LCP. The video starts after first paint or idle,
 * and stays off for prefers-reduced-motion, Save-Data, and 2g/slow-2g.
 */
export const HERO_VIDEO_WEBM = '/video/hero-fencing.webm';
export const HERO_VIDEO_MP4 = '/video/hero-fencing.mp4';
export const HERO_VIDEO_POSTER = '/video/hero-fencing-poster.jpg';

type NetworkInformation = {
    saveData?: boolean;
    effectiveType?: string;
};

type CinematicHeroBackdropProps = {
    posterSrc: string;
    posterAlt: string;
    objectPosition?: string;
    enableVideo?: boolean;
};

function connectionIsSlow(): boolean {
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (!connection) return false;
    if (connection.saveData) return true;
    return connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
}

function afterFirstPaintOrIdle(callback: () => void): () => void {
    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;
    const run = () => {
        if (!cancelled) callback();
    };

    const schedule = () => {
        const idle = window.requestIdleCallback;
        if (typeof idle === 'function') {
            idleId = idle(run, { timeout: 1600 });
        } else {
            timeoutId = window.setTimeout(run, 350);
        }
    };

    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(schedule);
    });

    return () => {
        cancelled = true;
        if (idleId && typeof window.cancelIdleCallback === 'function') {
            window.cancelIdleCallback(idleId);
        }
        if (timeoutId) window.clearTimeout(timeoutId);
    };
}

export default function CinematicHeroBackdrop({
    posterSrc,
    posterAlt,
    objectPosition = 'center',
    enableVideo = true,
}: CinematicHeroBackdropProps) {
    const mediaRef = useRef<HTMLDivElement>(null);
    const layerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [useVideo, setUseVideo] = useState(false);

    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let cancelStart = () => {};
        let cancelIdle = () => {};
        if (enableVideo && !reduceMotion && !connectionIsSlow()) {
            const startVideo = () => {
                const poster = mediaRef.current?.querySelector('img');
                const begin = () => {
                    cancelIdle = afterFirstPaintOrIdle(() => setUseVideo(true));
                };
                if (poster && !poster.complete) {
                    poster.addEventListener('load', begin, { once: true });
                    cancelIdle = () => poster.removeEventListener('load', begin);
                    return;
                }
                begin();
            };
            if (document.readyState === 'complete') startVideo();
            else window.addEventListener('load', startVideo, { once: true });
            cancelStart = () => {
                window.removeEventListener('load', startVideo);
                cancelIdle();
            };
        }
        if (reduceMotion) {
            return () => cancelStart();
        }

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
            cancelStart();
            window.removeEventListener('scroll', onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [enableVideo]);

    useEffect(() => {
        if (!useVideo) return;
        const video = videoRef.current;
        const hero = mediaRef.current?.closest('.cinematic-hero');
        if (!video || !hero) return;

        video.muted = true;
        video.defaultMuted = true;
        const play = () => {
            const attempt = video.play();
            if (attempt) attempt.catch(() => {});
        };
        play();

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) play();
                else video.pause();
            },
            { threshold: 0.12 },
        );
        observer.observe(hero);
        return () => {
            observer.disconnect();
            video.pause();
        };
    }, [useVideo]);

    return (
        <div ref={mediaRef} className="cinematic-hero-media" aria-hidden="true">
            <div ref={layerRef} className="cinematic-hero-parallax">
                <div className="cinematic-hero-kenburns">
                    <Image
                        src={posterSrc}
                        alt={posterAlt || 'Hero background'}
                        fill
                        priority
                        fetchPriority="high"
                        sizes="100vw"
                        className="cinematic-hero-poster object-cover"
                        style={{ objectPosition }}
                    />
                </div>
                {useVideo ? (
                    <video
                        ref={videoRef}
                        className="cinematic-hero-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={HERO_VIDEO_POSTER}
                    >
                        <source src={HERO_VIDEO_WEBM} type="video/webm" />
                        <source src={HERO_VIDEO_MP4} type="video/mp4" />
                    </video>
                ) : null}
            </div>
            <div className="cinematic-hero-overlay" />
        </div>
    );
}
