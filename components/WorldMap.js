'use client';
import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { DOTS, MAP } from '@/data/world-dots';
import Tag from './Tag';

/**
 * Stylised dot-matrix world. The drawing is decorative (aria-hidden); every country is a real
 * <button> over it (md and up) or a tag below it (phones), named for screen readers. Choosing one
 * opens its projects in the panel (aria-live).
 * points: [{ code, name, lon, lat, label, projects: [{ title, meta, href }], article: { href, label } }]
 * labels: { listLabel, hint }
 */
export default function WorldMap({ points, labels }) {
  const [current, setCurrent] = useState(null);
  const panelId = useId();
  const dotsPath = useMemo(() => DOTS.map(([x, y]) => `M${x} ${y}h0`).join(''), []);
  const pos = (c) => ({
    left: `${((c.lon + 180) / MAP.step / MAP.cols) * 100}%`,
    top: `${((MAP.latMax - c.lat) / MAP.step / MAP.rows) * 100}%`,
  });
  const selected = points.find((c) => c.code === current);

  return (
    <div className="grid-12 gap-y-10">
      <div className="relative col-span-12 lg:col-span-9">
        <svg viewBox={`0 0 ${MAP.cols} ${MAP.rows}`} className="block h-auto w-full" aria-hidden="true">
          <path d={dotsPath} stroke="currentColor" strokeOpacity="0.38" strokeWidth="0.5" strokeLinecap="round" fill="none" />
        </svg>
        <ul className="absolute inset-0" aria-label={labels.listLabel}>
          {points.map((c) => {
            const active = c.code === current;
            return (
              <li key={c.code} className="absolute" style={pos(c)}>
                <span
                  aria-hidden="true"
                  className={`absolute block size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--accent) md:hidden ${active ? 'scale-150 ring-4 ring-(--accent)/25' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setCurrent(c.code)}
                  aria-pressed={active}
                  aria-controls={panelId}
                  aria-label={`${c.name} : ${c.label}`}
                  className="group absolute hidden -translate-x-1/2 -translate-y-1/2 p-3 md:block"
                >
                  <span
                    aria-hidden="true"
                    className={`block size-2.5 rounded-full bg-(--accent) transition-transform duration-300 group-hover:scale-150 lg:size-3 ${
                      active ? 'scale-150 ring-4 ring-(--accent)/25' : ''
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`t-label pointer-events-none absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                    }`}
                  >
                    {c.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="col-span-12 flex flex-wrap gap-2 md:hidden">
        {points.map((c) => (
          <Tag key={c.code} pressed={c.code === current} onClick={() => setCurrent(c.code)}>
            {c.name}
          </Tag>
        ))}
      </div>

      <div id={panelId} aria-live="polite" className="col-span-12 border-t border-(--rule) pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        {selected ? (
          <>
            <p className="t-label t-accent">{selected.name}</p>
            <ul className="mt-4 space-y-4">
              {selected.projects.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="group block">
                    <span className="t-h3 block transition-colors group-hover:text-(--accent)">{p.title}</span>
                    <span className="t-label t-muted mt-1 block">{p.meta}</span>
                  </Link>
                </li>
              ))}
              {selected.article && (
                <li>
                  <Link href={selected.article.href} className="link">
                    {selected.article.label}
                  </Link>
                </li>
              )}
            </ul>
          </>
        ) : (
          <p className="t-muted">{labels.hint}</p>
        )}
      </div>
    </div>
  );
}
