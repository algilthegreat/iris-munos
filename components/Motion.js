'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Discreet scroll reveals ([data-reveal]) and light photo parallax ([data-parallax]).
// GSAP is loaded on demand; everything is skipped under prefers-reduced-motion.
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    // Reduced motion: CSS keeps [data-reveal] visible and nothing is animated.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx;
    let cancelled = false;
    const showAll = () => document.querySelectorAll('[data-reveal]').forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
    // Wait for the page load and an idle moment: GSAP never competes with the first screen.
    const idle = () =>
      new Promise((resolve) => {
        const go = () => ('requestIdleCallback' in window ? requestIdleCallback(resolve, { timeout: 1500 }) : setTimeout(resolve, 200));
        if (document.readyState === 'complete') go();
        else window.addEventListener('load', go, { once: true });
      });
    (async () => {
      let gsap, ScrollTrigger;
      await idle();
      if (cancelled) return;
      try {
        [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      } catch {
        showAll(); // never leave content hidden if GSAP fails to load
        return;
      }
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
        gsap.utils.toArray('[data-parallax]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });
      });
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
