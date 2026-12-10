const MOBILE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'daily', label: 'Daily' },
  { id: 'leafy', label: 'Leafy' },
  { id: 'gourds', label: 'Gourds' },
  { id: 'roots', label: 'Roots' },
  { id: 'herbs', label: 'Herbs' },
];

const MOBILE_PRICES = [
  { id: 'all', label: 'All' },
  { id: 'under30', label: 'Under ₹30' },
  { id: '30to50', label: '₹30 – ₹50' },
  { id: 'above50', label: 'Above ₹50' },
];

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  activeCategory,
  onSelectCategory,
  activePrice,
  onSelectPrice,
  onResetAll,
}) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-filter-drawer"
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-filter-title"
    >
      <div className="fixed inset-0 bg-light-on-surface/40" onClick={onClose} />
      <aside className="fixed left-0 top-0 bottom-0 w-80 max-w-full bg-light-surface-container-lowest border-r border-light-outline-variant flex flex-col justify-between z-10">
        <div className="p-gutter-md border-b border-light-outline-variant flex items-center justify-between">
          <h2
            id="mobile-filter-title"
            className="font-headline text-headline-sm text-light-on-surface"
          >
            Filter Vegetables
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-md flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface">
              Category
            </h3>
            <div className="flex flex-wrap gap-gutter-xs">
              {MOBILE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onClose();
                  }}
                  className={
                    activeCategory === cat.id
                      ? 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md'
                      : 'px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-md'
                  }
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface">
              Price Range
            </h3>
            <div className="flex flex-wrap gap-gutter-xs">
              {MOBILE_PRICES.map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => {
                    onSelectPrice(pr.id);
                    onClose();
                  }}
                  className={
                    activePrice === pr.id
                      ? 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md'
                      : 'px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-md'
                  }
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-gutter-md border-t border-light-outline-variant flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              onResetAll();
              onClose();
            }}
            className="flex-1 py-2.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg"
          >
            Apply
          </button>
        </div>
      </aside>
    </div>
  );
}
