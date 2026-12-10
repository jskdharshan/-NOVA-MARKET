import { TESTIMONIALS } from '../data/catalog';

export function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div className="mb-8">
        <p data-design-text-token="label-md" className="font-label text-label-md text-light-primary mb-1">
          VERIFIED BUYERS
        </p>
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
        >
          Loved Across India
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TESTIMONIALS.map((t) => (
          <article
            key={t.name}
            className="h-full rounded-lg bg-light-surface-container-lowest p-6 shadow-sm border border-light-outline-variant/40 flex flex-col justify-between gap-4"
          >
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface">
              {t.quote}
            </p>
            <div className="flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
              <div>
                <h3 data-design-text-token="title-md" className="font-body text-title-md text-light-on-surface">
                  {t.name}
                </h3>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  {t.meta}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
