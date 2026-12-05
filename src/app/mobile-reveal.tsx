'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Below 900px the site doesn't use scroll-linked animation (it stalls mid-way when
// scrolling stops). Instead each block plays one short animation the first time it
// comes into view. This adds `.in` to those blocks; the styles are in
// public/css/responsive.css under "Reveal on entering the screen".
const TARGETS = '.fm-home .rv, .fm-home .rh, .fm-home .fan, .fm-home .svc, .fm-home .pin-track, .fm-home .ly, .fm-home .on, .fm-case .rv';

export function MobileReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const small = window.matchMedia('(max-width: 899px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!small || reduce || !('IntersectionObserver' in window)) return;

    const html = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    const els = document.querySelectorAll(TARGETS);
    // Anything already on screen shows straight away, so nothing blinks on load.
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
      else io.observe(el);
    });
    html.classList.add('m-reveal');

    return () => {
      io.disconnect();
      html.classList.remove('m-reveal');
    };
  }, [pathname]);

  return null;
}
