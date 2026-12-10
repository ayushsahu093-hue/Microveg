import { CATEGORY_NAV_ITEMS } from '../data/products';

export default function CategoryNav({ activeCategory = 'all', onSelectCategory, onOffersClick }) {
  return (
    <nav
      aria-label="Primary vegetable categories"
      className="bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-2.5 flex items-center gap-gutter-md overflow-x-auto">
        {CATEGORY_NAV_ITEMS.map((item) => {
          const isActive = activeCategory === item.id;
          return (
            <a
              key={item.id}
              href="#collection"
              onClick={(e) => {
                if (onSelectCategory) {
                  e.preventDefault();
                  onSelectCategory(item.id);
                }
              }}
              className={
                isActive
                  ? 'shrink-0 font-body text-label-lg text-light-primary border-b-2 border-light-primary pb-0.5'
                  : 'shrink-0 font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change'
              }
            >
              {item.label}
            </a>
          );
        })}
        <a
          href="#offers"
          onClick={(e) => {
            if (onOffersClick) {
              e.preventDefault();
              onOffersClick();
            }
          }}
          className="shrink-0 font-body text-label-lg text-light-primary bg-light-secondary-container px-3 py-1 rounded-full"
        >
          Today&apos;s Offers
        </a>
      </div>
    </nav>
  );
}
