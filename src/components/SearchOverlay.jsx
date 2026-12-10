import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PRODUCTS, formatINR } from '../data/catalog';

export function SearchOverlay({ isOpen, onClose, onAddToCart, onSearchSubmit }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return ALL_PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmed) ||
        product.subtitle.toLowerCase().includes(trimmed)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(query.trim(), results.length);
  };

  return (
    <div
      id="search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search NOVA MARKET"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-midnight-navy/70 flex items-start justify-center pt-20 px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-xl bg-light-surface-container-lowest p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-headline text-title-lg text-light-on-surface">Search NOVA MARKET</h2>
          <button
            id="close-search-btn"
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full hover:bg-light-surface-container-low inline-flex items-center justify-center"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headphones, sneakers, skincare, lamps..."
            className="flex-1 px-4 py-3 rounded-full border border-light-outline-variant focus:border-light-primary focus:ring-2 focus:ring-electric-blue/25 text-body-md"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg"
          >
            Search
          </button>
        </form>

        {query.trim() && (
          <div className="mt-4 max-h-72 overflow-y-auto divide-y divide-light-outline-variant/40">
            {results.length === 0 ? (
              <p className="py-4 text-center font-body text-body-md text-light-on-surface-variant">
                No products matched &ldquo;{query.trim()}&rdquo;.
              </p>
            ) : (
              results.map((product) => (
                <div key={product.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.image}
                      alt={product.alt}
                      className="w-12 h-12 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-headline text-title-md text-light-on-surface truncate">
                        {product.name}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {product.subtitle} • {formatINR(product.price)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="px-4 py-1.5 rounded-full bg-midnight-navy text-pure-white font-body text-label-md hover:bg-dark-charcoal shrink-0"
                  >
                    Add
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
