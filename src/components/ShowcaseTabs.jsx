import { BEST_SELLERS, NEW_ARRIVALS, formatINR } from '../data/catalog';

export function ShowcaseTabs({ activeTab, onChangeTab, onAddToCart }) {
  const isBestSellers = activeTab === 'bestsellers';
  const items = isBestSellers ? BEST_SELLERS : NEW_ARRIVALS;

  return (
    <section
      id="showcase"
      className="bg-light-surface-container-low py-14 border-y border-light-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p data-design-text-token="label-md" className="font-label text-label-md text-light-primary mb-1">
              CURATED PICKS
            </p>
            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
            >
              Best Sellers &amp; New Arrivals
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Showcase filter"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50"
          >
            <button
              type="button"
              role="tab"
              id="tab-bestsellers"
              aria-selected={isBestSellers}
              aria-controls="panel-bestsellers"
              onClick={() => onChangeTab('bestsellers')}
              className={`px-5 py-2 rounded-full font-body text-label-lg ${
                isBestSellers
                  ? 'bg-midnight-navy text-pure-white'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Best Sellers
            </button>
            <button
              type="button"
              role="tab"
              id="tab-newarrivals"
              aria-selected={!isBestSellers}
              aria-controls="panel-newarrivals"
              onClick={() => onChangeTab('newarrivals')}
              className={`px-5 py-2 rounded-full font-body text-label-lg ${
                !isBestSellers
                  ? 'bg-midnight-navy text-pure-white'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        <div
          id={isBestSellers ? 'panel-bestsellers' : 'panel-newarrivals'}
          role="tabpanel"
          aria-labelledby={isBestSellers ? 'tab-bestsellers' : 'tab-newarrivals'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
        >
          {items.map((item) => (
            <article
              key={`${activeTab}-${item.id}`}
              className="h-full rounded-lg bg-light-surface-container-lowest p-4 shadow-sm border border-light-outline-variant/40 flex flex-col justify-between gap-3"
            >
              <div>
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-44 object-cover rounded-md mb-3"
                />
                <span
                  data-design-text-token="label-sm"
                  className={`font-label text-label-sm ${
                    isBestSellers ? 'text-light-primary' : 'text-success'
                  }`}
                >
                  {item.tag}
                </span>
                <h3
                  data-design-text-token="title-lg"
                  className="font-headline text-title-lg text-light-on-surface mt-1"
                >
                  {item.name}
                </h3>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  {item.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span
                  data-design-text-token="title-md"
                  className="font-body text-title-md text-light-on-surface tabular-nums"
                >
                  {formatINR(item.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onAddToCart(item)}
                  className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 transition-transform duration-state-change active:scale-[0.98]"
                >
                  Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
