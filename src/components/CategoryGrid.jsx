import { CATEGORIES } from '../data/catalog';

export function CategoryGrid({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p data-design-text-token="label-md" className="font-label text-label-md text-light-primary mb-1">
            CURATED AISLES
          </p>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
          >
            Shop by Categories
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onSelectCategory(null)}
          data-design-text-token="label-lg"
          className="font-body text-label-lg text-light-primary inline-flex items-center gap-1 hover:underline"
        >
          {selectedCategory ? 'Reset Filter' : 'All Categories'}{' '}
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(isSelected ? null : category.id)}
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className={`h-full rounded-lg bg-light-surface-container-lowest p-4 shadow-sm border flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform duration-card-lift ${
                isSelected
                  ? 'border-light-primary ring-2 ring-electric-blue/30'
                  : 'border-light-outline-variant/50'
              }`}
            >
              <img
                src={category.image}
                alt={category.alt}
                className="w-24 h-24 object-cover rounded-md"
              />
              <div>
                <h3 data-design-text-token="title-md" className="font-body text-title-md text-light-on-surface">
                  {category.name}
                </h3>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  {category.itemsCount} items
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
