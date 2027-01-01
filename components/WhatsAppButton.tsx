'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { TAPCARD_WA, waLink } from '@/lib/site';

export default function WhatsAppButton() {
  const [showTop, setShowTop] = useState(false);
  // Product pages have their own mobile action bar.
  const pathname = usePathname();
  const productPage = /^\/products\/[^/]+\/[^/]+\/[^/]+$/.test(pathname);
  // TapCard chats go to the TapCard number; everything else to Rapid Corp.
  const href = pathname.startsWith('/tapcard')
    ? waLink('Hello, I want to know about TapCard review cards.', TAPCARD_WA)
    : waLink('Hello Rapid Corp, I would like to discuss an IT or security project.');

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`fixed bottom-6 right-6 z-40 flex-col items-center gap-3 ${productPage ? 'hidden lg:flex' : 'flex'}`}>
      {/* Scroll to Top */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-11 h-11 rounded-full bg-white text-ink border border-surface-line shadow-lg flex items-center justify-center hover:bg-surface-soft hover:text-primary transition-all duration-200"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* WhatsApp Floating Button */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Rapid Corp on WhatsApp"
        className="w-13 h-13 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:bg-[#20ba59] flex items-center gap-2 font-semibold text-sm transition-all duration-200 hover:scale-105"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
