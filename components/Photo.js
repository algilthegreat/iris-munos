import manifest from '@/data/images.json';
import { asset } from '@/lib/site';
import { altFor } from '@/i18n';

/**
 * <Photo name="dsc8753" alt="…" sizes="(min-width:1024px) 50vw, 100vw" />
 * Responsive WebP from `npm run images`. alt is required (prop, or data/i18n/<lang>.js alt[name]);
 * pass alt="" only for a purely decorative image.
 * priority: hero image (eager + fetchpriority high).
 */
export default function Photo({
  name,
  alt,
  lang = 'fr',
  sizes = '100vw',
  priority = false,
  ratio, // e.g. "4/5" to crop with object-fit
  className = '',
  imgClassName = '',
  position = 'center',
  zoom = false,
  parallax = false,
}) {
  const img = manifest[name];
  if (!img) {
    if (process.env.NODE_ENV !== 'production') throw new Error(`<Photo>: unknown image "${name}". Run npm run images.`);
    return null;
  }
  const altText = alt ?? altFor(lang, name);
  if (altText === undefined) throw new Error(`<Photo>: alt text missing for "${name}".`);

  const srcSet = img.widths.map((w) => `${asset(`/img/${name}-${w}.webp`)} ${w}w`).join(', ');
  const fallback = asset(`/img/${name}-${img.widths.find((w) => w >= 800) || img.widths.at(-1)}.webp`);
  const style = { aspectRatio: ratio || `${img.width}/${img.height}`, backgroundColor: img.color };

  return (
    <div className={`photo-frame ${zoom ? 'photo-zoom' : ''} ${className}`} style={style}>
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        width={img.width}
        height={img.height}
        alt={altText}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
        style={{ objectPosition: position, ...(parallax ? { height: '116%', marginTop: '-8%' } : null) }}
        data-parallax={parallax ? '' : undefined}
      />
    </div>
  );
}
