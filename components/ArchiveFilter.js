'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import Tag from './Tag';

const uniq = (arr) => [...new Set(arr)];
const fmt = (s, n) => s.replace('{n}', n);

/**
 * Filterable timeline: year, country, discipline.
 * items: [{ id, year, country, discipline, title, href }] already translated on the server.
 * labels: { year, country, discipline, all, countOne, countMany, none }
 */
export default function ArchiveFilter({ items, labels, locale = 'fr' }) {
  const [year, setYear] = useState(null);
  const [country, setCountry] = useState(null);
  const [discipline, setDiscipline] = useState(null);

  const years = useMemo(() => uniq(items.map((i) => i.year)).sort((a, b) => b - a), [items]);
  const countries = useMemo(() => uniq(items.map((i) => i.country)).sort((a, b) => a.localeCompare(b, locale)), [items, locale]);
  const disciplines = useMemo(() => uniq(items.map((i) => i.discipline)).sort((a, b) => a.localeCompare(b, locale)), [items, locale]);

  const shown = items
    .filter((i) => (!year || i.year === year) && (!country || i.country === country) && (!discipline || i.discipline === discipline))
    .sort((a, b) => b.year - a.year);
  const grouped = uniq(shown.map((i) => i.year)).map((y) => [y, shown.filter((i) => i.year === y)]);

  const Group = ({ legend, values, value, set }) => (
    <fieldset className="mt-8 first:mt-0">
      <legend className="t-label t-muted mb-3">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        <Tag pressed={!value} onClick={() => set(null)}>
          {labels.all}
        </Tag>
        {values.map((v) => (
          <Tag key={v} pressed={value === v} onClick={() => set(value === v ? null : v)}>
            {v}
          </Tag>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="grid-12 gap-y-14">
      <div className="col-span-12 lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <Group legend={labels.year} values={years} value={year} set={setYear} />
          <Group legend={labels.country} values={countries} value={country} set={setCountry} />
          <Group legend={labels.discipline} values={disciplines} value={discipline} set={setDiscipline} />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-7 lg:col-start-6">
        <p className="t-muted" role="status">
          {fmt(shown.length === 1 ? labels.countOne : labels.countMany, shown.length)}
        </p>
        {grouped.length === 0 && <p className="mt-8">{labels.none}</p>}
        <ol className="mt-6">
          {grouped.map(([y, rows]) => (
            <li key={y} className="grid grid-cols-[5rem_1fr] gap-6 border-t border-(--rule) py-8 lg:grid-cols-[8rem_1fr]">
              <h2 className="t-accent-display font-serif text-4xl leading-none lg:text-5xl">{y}</h2>
              <ul className="space-y-6">
                {rows.map((r) => (
                  <li key={r.id}>
                    <p className="t-label t-muted">
                      {r.country} · {r.discipline}
                    </p>
                    {r.href ? (
                      <Link href={r.href} className="t-h3 mt-1 block transition-colors hover:text-(--accent)">
                        {r.title}
                      </Link>
                    ) : (
                      <p className="t-h3 mt-1">{r.title}</p>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
