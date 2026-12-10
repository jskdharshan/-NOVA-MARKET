import { TRENDING_PRODUCTS, formatINR } from '../data/catalog';

export function TrendingProducts({ wishlistIds, onToggleWishlist, onAddToCart }) {
  return (
    <section id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p data-design-text-token="label-md" className="font-label text-label-md text-light-primary mb-1">
            MOST LOVED RIGHT NOW
          </p>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
          >
            Trending Products
          </h2>
        </div>
        <a
          href="#showcase"
          data-design-text-token="label-lg"
          className="font-body text-label-lg text-light-primary inline-flex items-center gap-1 hover:underline"
        >
          View All{' '}
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </a>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {TRENDING_PRODUCTS.map((product) => {
          const isWishlisted = wishlistIds.includes(product.id);
          const badgeClass =
            product.badge.tone === 'mint'
              ? 'bg-mint text-midnight-navy'
              : 'bg-coral text-midnight-navy';

          return (
            <article
              key={product.id}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="h-full rounded-lg bg-light-surface-container-lowest p-4 shadow-md border border-light-outline-variant/40 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform duration-card-lift"
            >
              <div>
                <div className="relative rounded-md overflow-hidden bg-light-surface-container-low mb-3">
                  <a href={`#${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.alt}
                      className="w-full h-52 object-cover"
                    />
                  </a>
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-label text-label-sm ${badgeClass}`}
                  >
                    {product.badge.text}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    aria-label={`Save ${product.name} to Wishlist`}
                    aria-pressed={isWishlisted}
                    className={`wishlist-toggle absolute top-3 right-3 w-9 h-9 rounded-full bg-pure-white shadow-sm inline-flex items-center justify-center hover:text-coral transition-colors ${
                      isWishlisted ? 'text-coral' : 'text-light-on-surface'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      aria-hidden="true"
                    >
                      favorite
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-1 text-light-on-surface-variant mb-1">
                  <span
                    className="material-symbols-outlined text-coral text-body-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <a href={`#${product.id}`} className="block">
                  <h3
                    data-design-text-token="title-lg"
                    className="font-headline text-title-lg text-light-on-surface hover:text-light-primary"
                  >
                    {product.name}
                  </h3>
                </a>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  {product.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-baseline gap-2">
                  <span
                    data-design-text-token="title-md"
                    className="font-body text-title-md text-light-on-surface tabular-nums"
                  >
                    {formatINR(product.price)}
                  </span>
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums"
                  >
                    {formatINR(product.originalPrice)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-midnight-navy text-pure-white hover:bg-dark-charcoal transition-transform duration-state-change active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    shopping_bag
                  </span>
                  <span data-design-text-token="label-lg" className="font-body text-label-lg">
                    Add to Cart
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
