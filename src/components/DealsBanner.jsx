import { useEffect, useState } from 'react';

const INITIAL_SECONDS = 8 * 3600 + 42 * 60 + 19;

export function DealsBanner() {
  const [remainingSeconds, setRemainingSeconds] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  const hours = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(remainingSeconds % 60).padStart(2, '0');

  return (
    <section id="deals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-xl bg-midnight-navy text-pure-white p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span data-design-text-token="label-md" className="font-label text-label-md text-coral">
            FLASH DEAL EVENT
          </span>
          <h2
            data-design-text-token="display-md"
            className="font-headline text-display-md-mobile lg:text-display-md text-pure-white"
          >
            Up to 40% Off Signature Tech &amp; Style
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-dark-on-surface-variant max-w-prose"
          >
            Use code <strong className="text-mint font-label">NOVA20</strong> at checkout for an
            extra ₹1,000 off orders above ₹6,999.
          </p>
          <div className="pt-2">
            <a
              href="#trending"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-coral text-midnight-navy font-body text-label-lg hover:opacity-95"
            >
              <span>Shop Deals</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                bolt
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-dark-charcoal p-4 border border-dark-outline-variant/50">
            <p
              id="deal-hours"
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile lg:text-display-md text-pure-white tabular-nums"
            >
              {hours}
            </p>
            <p
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-dark-on-surface-variant"
            >
              HOURS
            </p>
          </div>
          <div className="rounded-lg bg-dark-charcoal p-4 border border-dark-outline-variant/50">
            <p
              id="deal-mins"
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile lg:text-display-md text-pure-white tabular-nums"
            >
              {mins}
            </p>
            <p
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-dark-on-surface-variant"
            >
              MINUTES
            </p>
          </div>
          <div className="rounded-lg bg-dark-charcoal p-4 border border-dark-outline-variant/50">
            <p
              id="deal-secs"
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile lg:text-display-md text-mint tabular-nums"
            >
              {secs}
            </p>
            <p
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-dark-on-surface-variant"
            >
              SECONDS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
