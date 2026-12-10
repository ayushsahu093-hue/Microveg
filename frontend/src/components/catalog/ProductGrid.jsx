import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  columnsClass = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch',
  emptyTitle = 'No matching vegetables found',
  emptyButtonLabel = 'Reset Filters',
  onResetFilters,
  useStorefrontStockBadge = false,
  onProductClick,
}) {
  if (products.length === 0) {
    return (
      <div className={columnsClass}>
        <div className="col-span-full rounded-lg bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant">
            search_off
          </span>
          <p className="font-title text-title-md text-light-on-surface">
            {emptyTitle}
          </p>
          {onResetFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg"
            >
              {emptyButtonLabel}
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={columnsClass}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          displayStockLabel={
            useStorefrontStockBadge
              ? product.storefrontStockBadge || product.stock
              : product.stock
          }
          onProductClick={onProductClick}
        />
      ))}
    </div>
  );
}
