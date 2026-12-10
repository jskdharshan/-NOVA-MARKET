import { IMAGES } from '../data/catalog';

export function FeaturedCollection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-xl bg-light-surface-container-lowest p-6 lg:p-10 shadow-md border border-light-outline-variant/40">
        <div className="lg:col-span-7">
          <img
            src={IMAGES.editorial}
            alt="Nova Market Mono-Minimalist Editorial Collection"
            className="w-full h-72 lg:h-96 object-cover rounded-lg"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span data-design-text-token="label-md" className="font-label text-label-md text-light-primary">
            FEATURED COLLECTION
          </span>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
          >
            The Quiet Studio Edit
          </h2>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
            Tactile ceramics, acoustic hardware, and everyday carry designed in-house for calm,
            clutter-free living.
          </p>
          <a
            href="#categories"
            className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-midnight-navy text-pure-white font-body text-label-lg hover:bg-dark-charcoal"
          >
            <span>Explore the Edit</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
