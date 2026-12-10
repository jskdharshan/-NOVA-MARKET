import { VALUE_PROPS } from '../data/catalog';

export function ValueProps() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <h2
        data-design-text-token="headline-md"
        className="font-headline text-headline-md text-light-on-surface text-center mb-8"
      >
        Why Shop With NOVA MARKET
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {VALUE_PROPS.map((item) => (
          <div
            key={item.title}
            className={`${
              item.colSpan ? 'col-span-2 md:col-span-1 ' : ''
            }rounded-lg bg-light-surface-container-lowest p-5 border border-light-outline-variant/40 flex flex-col items-center text-center gap-2`}
          >
            <span
              className="material-symbols-outlined text-light-primary text-headline-md"
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <h3 data-design-text-token="title-md" className="font-body text-title-md text-light-on-surface">
              {item.title}
            </h3>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
