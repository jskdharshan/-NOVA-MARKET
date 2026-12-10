import { useEffect } from 'react';
import { formatINR } from '../data/catalog';

export function MiniCartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      id="mini-cart-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-midnight-navy/60"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-light-surface-container-lowest text-light-on-surface h-full min-h-screen p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-light-outline-variant">
            <h2 data-design-text-token="title-lg" className="font-headline text-title-lg">
              Your Bag
            </h2>
            <button
              id="close-cart-btn"
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="w-9 h-9 rounded-full hover:bg-light-surface-container-low inline-flex items-center justify-center"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div id="mini-cart-items" className="py-6 flex flex-col gap-4">
            {items.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-headline-lg text-muted-grey"
                  aria-hidden="true"
                >
                  shopping_bag
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Your bag is currently empty.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-md bg-light-surface-container-low"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-headline text-title-md truncate">{item.name}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Qty: {item.quantity} • {item.variant || 'Standard'}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-6 h-6 rounded-full bg-pure-white border border-light-outline-variant inline-flex items-center justify-center text-body-sm hover:bg-light-surface-container"
                      >
                        -
                      </button>
                      <span className="font-label text-label-sm tabular-nums min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-6 h-6 rounded-full bg-pure-white border border-light-outline-variant inline-flex items-center justify-center text-body-sm hover:bg-light-surface-container"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="ml-2 font-body text-body-sm text-light-tertiary hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="font-body text-title-md tabular-nums shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
            <span id="mini-cart-subtotal" className="font-headline text-title-lg tabular-nums">
              {formatINR(subtotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-full border border-light-outline-variant text-center font-body text-label-lg hover:bg-light-surface-container-low"
          >
            Continue Shopping
          </button>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary text-center font-body text-label-lg hover:opacity-95 disabled:opacity-50"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
