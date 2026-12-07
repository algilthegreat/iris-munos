// Page title block: label, H1, italic lede. One idea, lots of air.
export default function PageHeader({ label, title, accent, lede, children }) {
  return (
    <section className="pb-16 pt-36 lg:pb-24 lg:pt-48" aria-labelledby="titre">
      <div className="wrap grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-9">
          {label && <p className="t-label t-accent hero-in">{label}</p>}
          <h1 id="titre" className="t-display hero-in mt-6" style={{ animationDelay: '0.12s' }}>
            {title} {accent && <em className="t-accent-display">{accent}</em>}
          </h1>
        </div>
        {lede && (
          <p className="t-lede hero-in col-span-12 max-w-[32ch] lg:col-span-6" style={{ animationDelay: '0.28s' }}>
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
