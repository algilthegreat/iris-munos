import Link from 'next/link';

// <Button href="/creations">Voir les créations</Button>  (variant: 'primary' | 'outline')
// href must already be localized (localize(lang, path)).
export default function Button({ href, children, variant = 'primary', external = false, newTabLabel = '(nouvel onglet)', className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      {children}
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </>
  );
  if (!href)
    return (
      <button type="button" className={cls} {...rest}>
        {inner}
      </button>
    );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener" {...rest}>
        {inner}
        <span className="sr-only"> {newTabLabel}</span>
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
