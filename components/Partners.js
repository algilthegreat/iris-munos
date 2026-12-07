import { PARTNERS } from '@/data/partners';
import PartnersMarquee from '@/components/PartnersMarquee';

/** Partner logos travelling along a wave. `labels` = dict.ui.partnersBand. */
export default function Partners({ labels, className = '' }) {
  const partners = PARTNERS.map(({ slug, name }) => ({ slug, name }));
  return (
    // White ground (not crème): the logos have white backgrounds, so they sit on the page with no frame.
    <section data-theme="creme" className={`section overflow-hidden bg-white text-(--fg) ${className}`} aria-labelledby="partenaires">
      <div className="wrap grid-12 gap-y-6">
        <div className="col-span-12 lg:col-span-5">
          <p className="t-label t-accent">{labels.label}</p>
          <h2 id="partenaires" className="t-h2 mt-4">
            {labels.title}
          </h2>
        </div>
        <p className="t-muted col-span-12 max-w-[42ch] self-end lg:col-span-5 lg:col-start-8">{labels.text}</p>
      </div>
      <div className="mt-10 lg:mt-14">
        <PartnersMarquee partners={partners} labels={labels} />
      </div>
    </section>
  );
}
