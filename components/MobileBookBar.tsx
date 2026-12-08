'use client';

import { useEffect, useState } from 'react';

/** Phones only: keeps the booking action in reach once the hero has scrolled
 * away, and gets out of the way while the hero, the booking form or the footer is on screen. */
export function MobileBookBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById('top'),
      document.getElementById('book'),
      document.querySelector('footer'),
    ].filter((el): el is HTMLElement => el !== null);
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setShow(onScreen.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line-strong bg-bg px-4 pt-3 transition-transform duration-300 min-[761px]:hidden ${show ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
      style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
    >
      <a
        href="#book"
        tabIndex={show ? 0 : -1}
        className="cta flex w-full items-center justify-center gap-3 rounded-[2px] bg-accent px-6 py-3.5 text-base font-semibold text-accent-ink"
      >
        Show me my lost hours, free <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
