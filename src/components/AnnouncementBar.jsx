export function AnnouncementBar() {
  return (
    <div className="bg-midnight-navy text-pure-white border-b border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <p data-design-text-token="body-sm" className="font-body text-body-sm text-pure-white">
          Free Express Delivery across India on orders above ₹1,499
        </p>
        <div className="flex items-center gap-4">
          <span data-design-text-token="label-sm" className="font-label text-label-sm text-mint">
            LIMITED DROP: 30% OFF AUDIO &amp; FOOTWEAR
          </span>
          <a
            href="#deals"
            data-design-text-token="label-sm"
            className="font-label text-label-sm text-coral underline hover:opacity-80"
          >
            Shop Deals
          </a>
        </div>
      </div>
    </div>
  );
}
