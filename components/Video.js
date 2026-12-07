'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Loop mode (hero): muted, looping, playsInline. The poster is a real responsive <img>
 * (fast LCP on phones); the video file is only fetched after the page has loaded, then
 * fades in. Under reduced motion it stays on the poster. Visible pause/play control.
 * Feature mode: one large performance video, sound on demand, optional captions track.
 */
export default function Video({
  sources, // [{ src, media?, type? }]
  poster, // { small, large } WebP
  loop = false,
  priority = false,
  captions, // { src, label, srclang }
  label, // accessible name
  className = '',
  labels = {},
}) {
  const t = {
    pause: 'Pause',
    play: 'Lecture',
    pauseVideo: 'Mettre la vidéo en pause',
    playVideo: 'Lire la vidéo',
    playFeature: 'Lire la vidéo',
    soundOn: 'Activer le son',
    soundOff: 'Couper le son',
    ...labels,
  };
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(!loop); // loop videos get their sources after load
  const [shown, setShown] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!loop) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setReady(true);
    // Phones: wait for the first gesture, so the poster stays the page's main paint
    // and no video bytes compete with the first screen on a slow connection.
    if (!window.matchMedia('(min-width: 1024px)').matches) {
      const evts = ['scroll', 'pointerdown', 'keydown', 'touchstart'];
      const go = () => { evts.forEach((e) => window.removeEventListener(e, go)); start(); };
      evts.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
      return () => evts.forEach((e) => window.removeEventListener(e, go));
    }
    if (document.readyState === 'complete') {
      const id = setTimeout(start, 300);
      return () => clearTimeout(id);
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, [loop]);

  useEffect(() => {
    if (!loop || !ready) return;
    const v = ref.current;
    v.load();
    const p = v.play();
    if (p) p.catch(() => setPlaying(false));
  }, [loop, ready]);

  const toggle = () => {
    const v = ref.current;
    if (!ready) setReady(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <div className={`overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      {poster && (
        <img
          src={poster.small}
          srcSet={`${poster.small} 854w, ${poster.large} 1920w`}
          sizes="100vw"
          width={1920}
          height={1012}
          alt=""
          aria-hidden="true"
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${shown ? 'opacity-100' : 'opacity-0'}`}
        muted
        loop={loop}
        playsInline
        preload={loop ? 'none' : 'metadata'}
        aria-label={label}
        onPlaying={() => { setPlaying(true); setShown(true); }}
        onPause={() => setPlaying(false)}
        {...(loop ? { 'aria-hidden': true, tabIndex: -1 } : {})}
      >
        {ready &&
          sources.map((s) => <source key={s.src} src={s.src} type={s.type || 'video/mp4'} media={s.media} />)}
        {captions && <track kind="captions" src={captions.src} srcLang={captions.srclang || 'fr'} label={captions.label || 'Français'} />}
      </video>

      {loop ? (
        <button
          type="button"
          onClick={toggle}
          className="t-label absolute bottom-6 right-6 z-10 flex min-h-11 items-center gap-2 border border-creme/50 px-4 text-creme transition-colors hover:bg-creme hover:text-noir lg:bottom-10 lg:right-20"
          aria-label={playing ? t.pauseVideo : t.playVideo}
        >
          {playing ? t.pause : t.play}
        </button>
      ) : (
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-3 p-6 lg:p-10">
          <button type="button" onClick={toggle} className="btn btn-primary" aria-label={playing ? t.pauseVideo : `${t.playFeature} : ${label}`}>
            {playing ? t.pause : t.playFeature}
          </button>
          <button type="button" onClick={toggleSound} className="btn btn-outline bg-noir/40 text-creme" aria-pressed={!muted}>
            {muted ? t.soundOn : t.soundOff}
          </button>
        </div>
      )}
    </div>
  );
}
