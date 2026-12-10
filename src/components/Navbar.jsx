export function Navbar({
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenCart,
  onNavigateTab,
}) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-sm bg-midnight-navy text-pure-white inline-flex items-center justify-center font-headline text-title-md">
            N
          </span>
          <span
            data-design-text-token="title-lg"
            className="font-headline text-title-lg text-light-on-surface tracking-tight"
          >
            NOVA MARKET
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <a
            href="#top"
            data-design-text-token="label-lg"
            className="font-body text-label-lg text-light-primary"
          >
            Home
          </a>
          <a
            href="#trending"
            data-design-text-token="label-lg"
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary"
          >
            Shop
          </a>
          <a
            href="#categories"
            data-design-text-token="label-lg"
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary"
          >
            Categories
          </a>
          <a
            href="#showcase"
            onClick={() => onNavigateTab('newarrivals')}
            data-design-text-token="label-lg"
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary"
          >
            New Arrivals
          </a>
          <a
            href="#showcase"
            onClick={() => onNavigateTab('bestsellers')}
            data-design-text-token="label-lg"
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary"
          >
            Best Sellers
          </a>
          <a
            href="#deals"
            data-design-text-token="label-lg"
            className="font-body text-label-lg text-light-tertiary hover:opacity-80"
          >
            Deals
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            id="open-search-btn"
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>

          <a
            href="#trending"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              favorite
            </span>
            <span
              id="nav-wishlist-count"
              data-component-id="badge-numeric"
              data-component-type="badge"
              data-component-variant="numeric"
              className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-coral text-midnight-navy inline-flex items-center justify-center font-label text-label-sm tabular-nums"
            >
              {wishlistCount}
            </span>
          </a>

          <a
            href="#newsletter"
            aria-label="Customer Account"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person
            </span>
          </a>

          <button
            id="open-cart-btn"
            type="button"
            onClick={onOpenCart}
            aria-label="Open Shopping Cart"
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-midnight-navy text-pure-white hover:bg-dark-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span
              id="nav-cart-count"
              data-design-text-token="label-md"
              className="font-label text-label-md tabular-nums"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
