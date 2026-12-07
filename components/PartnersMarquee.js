'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/site';

// motion is only downloaded when this band is about to be seen.
const MarqueeAlongSvgPath = dynamic(() => import('@/components/ui/marquee-along-svg-path'), { ssr: false });

// A slow wave, wider than the screen: the logos enter and leave off-screen.
// wave(start x, half-waves, half-wave length, middle y, height) -> SVG path
const wave = (x0, n, len, y, amp) => {
  let d = `M${x0} ${y} C${x0 + len / 3} ${y - amp} ${x0 + (2 * len) / 3} ${y - amp} ${x0 + len} ${y}`;
  for (let i = 2; i <= n; i++) {
    const x = x0 + i * len;
    const up = i % 2 === 1;
    d += ` S${x - len / 3} ${up ? y - amp : y + amp} ${x} ${y}`;
  }
  return d;
};

// Path lengths leave room for 35 logos without overlap (~230 units each on wide screens).
const WAVES = {
  wide: { viewBox: '0 0 1200 320', path: wave(-3500, 9, 900, 160, 90), velocity: 0.55, aspect: 'aspect-[1200/320]', tile: 'h-[125px] w-[200px]' },
  narrow: { viewBox: '0 0 400 260', path: wave(-2800, 15, 400, 130, 75), velocity: 0.45, aspect: 'aspect-[400/260]', tile: 'h-[94px] w-[150px]' },
};

function Logo({ p, size = 'h-[70px] w-[112px]', className = '' }) {
  return (
    <div className={`flex ${size} items-center justify-center transition-transform duration-300 hover:scale-115 ${className}`} title={p.name}>
      <img src={asset(`/img/partners/${p.slug}.webp`)} alt="" width={320} height={200} decoding="async" draggable={false} className="h-full w-full object-contain" />
    </div>
  );
}

/** partners: [{ slug, name }]; labels: dict.ui.partnersBand */
export default function PartnersMarquee({ partners, labels }) {
  const box = useRef(null);
  const [mode, setMode] = useState(null); // null (server / first paint) | 'static' | 'wide' | 'narrow'
  const [near, setNear] = useState(false); // close to the viewport: load and run
  const [stopped, setStopped] = useState(false); // pause button

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 768px)');
    const pick = () => setMode(reduce.matches ? 'static' : wide.matches ? 'wide' : 'narrow');
    pick();
    reduce.addEventListener('change', pick);
    wide.addEventListener('change', pick);
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '300px 0px' });
    io.observe(box.current);
    return () => {
      reduce.removeEventListener('change', pick);
      wide.removeEventListener('change', pick);
      io.disconnect();
    };
  }, []);

  const wave = WAVES[mode];

  return (
    <div ref={box}>
      {/* Names for screen readers: the moving logos are decorative */}
      <ul className="sr-only">
        {partners.map((p) => (
          <li key={p.slug}>{p.name}</li>
        ))}
      </ul>

      {mode === null ? (
        <div aria-hidden="true" className="aspect-[400/260] w-full md:aspect-[1200/320]" />
      ) : mode === 'static' ? (
        <ul aria-hidden="true" className="wrap grid grid-cols-3 gap-x-6 gap-y-4 sm:grid-cols-5 lg:grid-cols-7">
          {partners.map((p) => (
            <li key={p.slug}>
              <Logo p={p} size="w-full aspect-[8/5]" className="hover:scale-100" />
            </li>
          ))}
        </ul>
      ) : (
        <>
          <div
            aria-hidden="true"
            className={`relative w-full overflow-hidden ${wave.aspect}`}
            style={{ maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)' }}
          >
            {near && (
              <MarqueeAlongSvgPath
                path={wave.path}
                viewBox={wave.viewBox}
                baseVelocity={wave.velocity}
                repeat={1}
                offsetRotate="0deg"
                enableRollingZIndex={false}
                slowdownOnHover
                slowDownFactor={0.15}
                draggable
                grabCursor
                dragSensitivity={0.05}
                paused={stopped || !near}
                responsive
                className="absolute inset-0"
              >
                {partners.map((p) => (
                  <Logo key={p.slug} p={p} size={wave.tile} />
                ))}
              </MarqueeAlongSvgPath>
            )}
          </div>
          <div className="wrap mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setStopped((s) => !s)}
              aria-pressed={stopped}
              aria-label={stopped ? labels.playLabel : labels.pauseLabel}
              className="t-label inline-flex min-h-11 items-center gap-2 border border-(--rule) px-4 transition-colors hover:border-(--accent)"
            >
              {stopped ? labels.play : labels.pause}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
