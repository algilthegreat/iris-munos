'use client';
import { useState } from 'react';
import { asset } from '@/lib/site';

/**
 * Light YouTube embed: a local WebP thumbnail and a play button. The YouTube player
 * (youtube-nocookie.com) is only loaded when the visitor presses play, so the page
 * stays fast and nothing is sent to Google before that.
 */
export default function YouTube({ id, title, duration, sizes = '100vw', labels = {}, small = false, className = '' }) {
  const t = { play: 'Lire la vidéo', provider: 'YouTube', ...labels };
  const [on, setOn] = useState(false);

  return (
    <figure className={`relative aspect-video overflow-hidden bg-noir ${className}`}>
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 block h-full w-full text-left" aria-label={`${t.play} : ${title} (${t.provider}, ${duration})`}>
          <img
            src={asset(`/img/yt-${id}-800.webp`)}
            srcSet={[480, 800, 1280].map((w) => `${asset(`/img/yt-${id}-${w}.webp`)} ${w}w`).join(', ')}
            sizes={sizes}
            width={1280}
            height={720}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/10 to-transparent" />
          <span aria-hidden="true" className={`absolute flex items-center justify-center rounded-full bg-creme/95 text-noir transition-transform duration-300 group-hover:scale-110 ${small ? 'left-4 top-4 h-11 w-11' : 'left-5 top-5 h-14 w-14 lg:left-8 lg:top-8 lg:h-16 lg:w-16'}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
          <span aria-hidden="true" className={`absolute flex items-end justify-between gap-4 text-creme ${small ? 'inset-x-4 bottom-4' : 'inset-x-5 bottom-5 lg:inset-x-8 lg:bottom-7'}`}>
            <span className={`font-serif leading-tight ${small ? 'text-lg' : 'text-xl lg:text-3xl'}`}>{title}</span>
            <span className="t-label shrink-0 text-creme/80">{duration}</span>
          </span>
        </button>
      )}
    </figure>
  );
}
