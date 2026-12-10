import { useState } from 'react';

export function NewsletterSection({ onSubscribe }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    onSubscribe(email.trim());
    setEmail('');
  };

  return (
    <section id="newsletter" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="rounded-xl bg-light-surface-container p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 border border-light-outline-variant/50">
        <div className="max-w-xl">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-on-surface mb-2"
          >
            Get Early Access to Drops &amp; ₹500 Off
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant"
          >
            Join 180,000+ shoppers receiving weekly new-arrival previews and member-only offers.
          </p>
        </div>

        <form id="newsletter-form" onSubmit={handleSubmit} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full sm:w-72 px-4 py-3 rounded-full bg-pure-white text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-2 focus:ring-electric-blue/25 text-body-md"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 shrink-0"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
