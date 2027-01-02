'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
    { href: '/start-here', label: 'Start Here' },
    { href: '/blog', label: 'Blog' },
    { href: '/course', label: 'Course' },
    { href: '/about', label: 'About' },
] as const;

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/95 backdrop-blur-md shadow-sm py-4 text-stone-900'
                : 'bg-transparent py-6 text-white'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-2xl font-black uppercase tracking-tighter custom-kerning">
                    The Mental Sport
                </Link>

                <div className="hidden md:flex items-center space-x-8">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`text-xs font-black uppercase tracking-[0.2em] hover:text-zinc-500 transition-colors ${!scrolled && 'hover:text-zinc-300'}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/free-guide"
                        className={`px-6 py-2 rounded-none font-bold text-xs uppercase tracking-widest transition-all ${scrolled
                            ? 'bg-zinc-900 text-white'
                            : 'bg-white text-zinc-900'
                            } cta-flip cta-magnetic cta-shimmer ${scrolled ? 'cta-flip-solid' : 'cta-flip-light'}`}
                    >
                        Get the free guide
                    </Link>
                </div>

                <button
                    className="md:hidden p-2"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-stone-900 text-white py-6 shadow-xl md:hidden">
                    <div className="flex flex-col space-y-4 px-6">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="text-2xl font-black uppercase tracking-tighter text-white hover:text-zinc-400"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href="/free-guide"
                            onClick={() => setIsOpen(false)}
                            className="text-2xl font-black uppercase tracking-tighter text-red-500 hover:text-red-400"
                        >
                            Get the free guide
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
