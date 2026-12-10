export function Footer() {
  return (
    <footer className="bg-midnight-navy text-pure-white border-t border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-sm bg-electric-blue text-pure-white inline-flex items-center justify-center font-headline text-title-md">
              N
            </span>
            <span data-design-text-token="title-lg" className="font-headline text-title-lg text-pure-white">
              NOVA MARKET
            </span>
          </div>
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-variant">
            Discover Better. Shop Smarter. Direct-to-consumer essentials crafted for modern India.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="text-dark-on-surface-variant hover:text-pure-white font-label text-label-md"
            >
              IG
            </a>
            <a
              href="#youtube"
              aria-label="YouTube"
              className="text-dark-on-surface-variant hover:text-pure-white font-label text-label-md"
            >
              YT
            </a>
            <a
              href="#x"
              aria-label="X"
              className="text-dark-on-surface-variant hover:text-pure-white font-label text-label-md"
            >
              X
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 data-design-text-token="title-md" className="font-headline text-title-md text-pure-white mb-1">
            Company
          </h3>
          <a href="#top" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white">
            About Us
          </a>
          <a
            href="#newsletter"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white"
          >
            Contact Us
          </a>
          <a
            href="#newsletter"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white"
          >
            Help Center
          </a>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 data-design-text-token="title-md" className="font-headline text-title-md text-pure-white mb-1">
            Policies
          </h3>
          <a href="#deals" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white">
            Shipping Policy
          </a>
          <a href="#deals" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white">
            Return &amp; Refund Policy
          </a>
          <a href="#privacy" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white">
            Privacy Policy
          </a>
          <a href="#terms" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white">
            Terms &amp; Conditions
          </a>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 data-design-text-token="title-md" className="font-headline text-title-md text-pure-white mb-1">
            Payment Methods
          </h3>
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-variant">
            UPI • RuPay • Visa • Mastercard • NetBanking • Cash on Delivery
          </p>
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-mint pt-2">
            All prices inclusive of GST (₹)
          </p>
        </div>
      </div>
      <div className="border-t border-dark-outline-variant/30 py-4 text-center">
        <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-variant">
          © 2026 NOVA MARKET Retail Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
