const CATEGORY_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'daily', label: 'Daily' },
  { id: 'leafy', label: 'Leafy' },
  { id: 'gourds', label: 'Gourds' },
  { id: 'roots', label: 'Roots' },
  { id: 'herbs', label: 'Herbs' },
];

const COLLECTION_CATEGORIES = [
  { id: 'all', label: 'All Vegetables' },
  { id: 'daily', label: 'Daily Essentials' },
  { id: 'leafy', label: 'Leafy Greens' },
  { id: 'gourds', label: 'Gourds & Pods' },
  { id: 'roots', label: 'Roots & Crucifers' },
  { id: 'herbs', label: 'Fresh Herbs' },
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under30', label: 'Under ₹30' },
  { id: '30to50', label: '₹30 – ₹50' },
  { id: 'above50', label: 'Above ₹50' },
];

const PACK_OPTIONS = [
  { value: '1 kg', label: '1 kg', shortLabel: '1 kg' },
  { value: '500 g', label: '500 g', shortLabel: '500 g' },
  { value: '250 g', label: '250 g', shortLabel: '250 g' },
  { value: '1 pc', label: 'Pieces / Bunches', shortLabel: '1 pc' },
];

export default function FilterSidebar({
  variant = 'storefront',
  activeCategory,
  onSelectCategory,
  activePrice = 'all',
  onSelectPrice,
  selectedUnits,
  onToggleUnit,
  inStockOnly,
  onToggleInStock,
  outOfStockOnly = false,
  onToggleOutOfStock,
  onResetFilters,
  categoryCounts = {},
  stockCounts = { inStock: 10, outStock: 2 },
}) {
  if (variant === 'collection') {
    return (
      <aside
        aria-label="Product filters"
        className="hidden lg:flex lg:col-span-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex-col gap-gutter-lg"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
          <span className="font-title text-title-md text-light-on-surface">
            Filter By
          </span>
          <button
            type="button"
            onClick={onResetFilters}
            className="font-body text-label-md text-light-primary hover:underline"
          >
            Clear all
          </button>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface">
            Category
          </h2>
          <div className="flex flex-col gap-gutter-xs">
            {COLLECTION_CATEGORIES.map((cat) => (
              <label
                key={cat.id}
                className="inline-flex items-center justify-between cursor-pointer py-1"
              >
                <span className="inline-flex items-center gap-gutter-sm">
                  <input
                    type="radio"
                    name="d-cat"
                    value={cat.id}
                    checked={activeCategory === cat.id}
                    onChange={() => onSelectCategory(cat.id)}
                    className="text-light-primary border-light-outline focus:ring-light-primary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">
                    {cat.label}
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <h2 className="font-title text-title-md text-light-on-surface">
            Price (₹)
          </h2>
          <div className="flex flex-col gap-gutter-xs">
            {PRICE_RANGES.map((pr) => (
              <label
                key={pr.id}
                className="inline-flex items-center gap-gutter-sm cursor-pointer"
              >
                <input
                  type="radio"
                  name="d-price"
                  value={pr.id}
                  checked={activePrice === pr.id}
                  onChange={() => onSelectPrice && onSelectPrice(pr.id)}
                  className="text-light-primary border-light-outline focus:ring-light-primary"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  {pr.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <h2 className="font-title text-title-md text-light-on-surface">
            Availability
          </h2>
          <label className="inline-flex items-center justify-between cursor-pointer">
            <span className="inline-flex items-center gap-gutter-sm">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => onToggleInStock(e.target.checked)}
                className="rounded border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface">
                In Stock
              </span>
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              {stockCounts.inStock}
            </span>
          </label>
          <label className="inline-flex items-center justify-between cursor-pointer">
            <span className="inline-flex items-center gap-gutter-sm">
              <input
                type="checkbox"
                checked={outOfStockOnly}
                onChange={(e) =>
                  onToggleOutOfStock && onToggleOutOfStock(e.target.checked)
                }
                className="rounded border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface">
                Out of Stock
              </span>
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              {stockCounts.outStock}
            </span>
          </label>
        </div>

        {/* Pack Unit */}
        <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <h2 className="font-title text-title-md text-light-on-surface">
            Unit / Pack Size
          </h2>
          <div className="flex flex-wrap gap-gutter-xs">
            {PACK_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedUnits.includes(opt.value)}
                  onChange={() => onToggleUnit(opt.value)}
                  className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                />
                <span className="font-mono text-mono-sm text-light-on-surface">
                  {opt.shortLabel}
                </span>
              </label>
            ))}
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="lg:col-span-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
        <span className="font-title text-title-md text-light-on-surface">
          Filters
        </span>
        <button
          type="button"
          onClick={onResetFilters}
          className="font-body text-label-md text-light-primary hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-title text-title-md text-light-on-surface">
          Category
        </h3>
        <div className="flex flex-wrap gap-gutter-xs">
          {CATEGORY_CHIPS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={
                  isActive
                    ? 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md'
                    : 'px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pack Unit Filter */}
      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-title text-title-md text-light-on-surface">
          Pack Size
        </h3>
        <div className="flex flex-col gap-gutter-xs">
          {PACK_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="inline-flex items-center gap-gutter-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedUnits.includes(opt.value)}
                onChange={() => onToggleUnit(opt.value)}
                className="rounded border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability Filter */}
      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-title text-title-md text-light-on-surface">
          Availability
        </h3>
        <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onToggleInStock(e.target.checked)}
            className="rounded border-light-outline text-light-primary focus:ring-light-primary"
          />
          <span className="font-body text-body-md text-light-on-surface">
            In Stock Only
          </span>
        </label>
      </div>
    </aside>
  );
}
