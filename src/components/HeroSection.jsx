import { IMAGES } from '../data/catalog';

export function HeroSection({ onAddBundle }) {
  return (
    <section id="top" className="bg-midnight-navy text-pure-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6 z-10">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-dark-charcoal border border-electric-blue/50">
            <span className="material-symbols-outlined text-mint text-title-md" aria-hidden="true">
              auto_awesome
            </span>
            <span data-design-text-token="label-md" className="font-label text-label-md text-mint">
              NEW SEASON 2026 • DIRECT TO YOU
            </span>
          </div>

          <h1
            data-design-text-token="display-lg"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-pure-white text-balance"
          >
            Everything You Love. One Place.
          </h1>

          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty"
          >
            Discover products that match your lifestyle. Explore premium collections, unlock
            exclusive deals, and enjoy a smarter shopping experience.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#trending"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-electric-blue text-pure-white shadow-lg hover:opacity-95 transition-transform duration-state-change active:scale-[0.98]"
            >
              <span data-design-text-token="label-lg" className="font-body text-label-lg">
                SHOP NOW
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a
              href="#categories"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-dark-charcoal text-pure-white border border-dark-outline-variant hover:bg-dark-surface-container-high transition-transform duration-state-change"
            >
              <span data-design-text-token="label-lg" className="font-body text-label-lg">
                EXPLORE COLLECTIONS
              </span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-dark-outline-variant/40">
            <div>
              <p
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-pure-white tabular-nums"
              >
                100%
              </p>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-variant">
                Direct-to-Consumer
              </p>
            </div>
            <div>
              <p
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-mint tabular-nums"
              >
                24h
              </p>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-variant">
                Metro Dispatch
              </p>
            </div>
            <div>
              <p
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-pure-white tabular-nums"
              >
                4.9★
              </p>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-variant">
                Verified Rating
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="hero-float-card relative rounded-xl overflow-hidden bg-dark-charcoal border border-dark-outline-variant/60 shadow-2xl">
            <img
              src={IMAGES.heroBundle}
              alt="Floating 3D composition of Nova Market sneakers, wireless headphones, smartwatch, and luxury perfume"
              className="w-full h-80 lg:h-[440px] object-cover"
            />
            <div className="p-4 bg-midnight-navy/95 border-t border-dark-outline-variant/50 flex items-center justify-between gap-4">
              <div>
                <p data-design-text-token="label-md" className="font-label text-label-md text-mint">
                  CURATED LAUNCH BUNDLE
                </p>
                <p data-design-text-token="title-md" className="font-body text-title-md text-pure-white">
                  Nova Studio Audio + Chrono Watch
                </p>
              </div>
              <button
                type="button"
                onClick={onAddBundle}
                className="px-4 py-2 rounded-full bg-pure-white text-midnight-navy font-body text-label-lg hover:bg-soft-ivory shrink-0"
              >
                <span data-design-text-token="label-lg">View Drop</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
