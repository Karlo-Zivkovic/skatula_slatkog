'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!localStorage.getItem('cookie_consent')) {
      setVisible(true);
    }
  }, []);

  // Expose the banner's height so other bottom-fixed bars (e.g. the petit fours
  // selection bar) can sit above it instead of being hidden underneath.
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!visible || !el) {
      root.style.removeProperty('--cookie-banner-h');
      return;
    }
    const update = () => root.style.setProperty('--cookie-banner-h', `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--cookie-banner-h');
    };
  }, [visible]);

  function respond(choice: 'accepted' | 'declined') {
    localStorage.setItem('cookie_consent', choice);
    window.dispatchEvent(new Event('cookie_consent_changed'));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div ref={ref} className="fixed bottom-0 left-0 right-0 z-50 bg-brown border-t border-white/10 px-6 py-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-cream/80 leading-relaxed">
          Koristimo kolačiće za analizu posjeta putem Google Analyticsa.{' '}
          <Link href="/privacy-policy" className="underline hover:text-cream transition-colors">
            Više informacija
          </Link>
          .
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={() => respond('declined')}
            className="text-sm text-cream/50 hover:text-cream transition-colors px-4 py-2"
          >
            Odbij
          </button>
          <button
            onClick={() => respond('accepted')}
            className="text-sm bg-gold text-brown font-medium px-5 py-2 rounded hover:bg-gold/90 transition-colors"
          >
            Prihvati
          </button>
        </div>
      </div>
    </div>
  );
}
