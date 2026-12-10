import { useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import { useStoreUI } from '../../contexts/StoreUIContext';
import QuantitySelector from '../common/QuantitySelector';

export default function ProductCard({
  product,
  displayStockLabel,
  onProductClick,
}) {
  const [unitIdx, setUnitIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { showToast } = useStoreUI();

  const activeUnit = product.units[unitIdx] || product.units[0];
  const stockText = displayStockLabel || product.stock;
  const isOut = product.stock === 'Out of Stock';
  const stockClass =
    stockText === 'In Stock'
      ? 'bg-light-secondary-container text-light-on-secondary-container'
      : 'bg-light-error-container text-light-on-error-container';

  const handleAddToCart = () => {
    if (isOut) return;
    addItem({
      id: product.id,
      name: product.name,
      unit: activeUnit.label,
      price: activeUnit.price,
      qty,
      image: product.image,
    });
    showToast(`Added ${qty} × ${product.name} (${activeUnit.label}) to cart`);
  };

  return (
    <article
      className={`h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm ${
        isOut ? '' : 'hover:border-light-primary'
      } transition-colors duration-state-change`}
    >
      <div className="flex flex-col gap-gutter-sm">
        <div
          onClick={() => onProductClick && onProductClick(product)}
          className={`relative rounded-md bg-light-surface-container-low overflow-hidden aspect-square ${
            onProductClick ? 'cursor-pointer' : ''
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover ${
              isOut ? 'grayscale opacity-75' : ''
            }`}
          />
          {product.discount ? (
            <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-leaf-accent text-light-on-surface font-body text-label-sm">
              {product.discount}
            </span>
          ) : null}
          <span
            className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full ${stockClass} font-body text-label-sm`}
          >
            {stockText}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3
            onClick={() => onProductClick && onProductClick(product)}
            className={`font-title text-title-md text-light-on-surface ${
              onProductClick ? 'cursor-pointer hover:text-light-primary' : ''
            }`}
          >
            {product.name}
          </h3>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-title text-title-lg text-light-on-surface tabular-nums">
              ₹{activeUnit.price}
            </span>
            {activeUnit.original ? (
              <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                ₹{activeUnit.original}
              </span>
            ) : null}
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              / {activeUnit.label}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-gutter-xs">
          {product.units.map((u, idx) => (
            <button
              key={u.label}
              type="button"
              disabled={isOut}
              onClick={() => setUnitIdx(idx)}
              className={`px-2.5 py-1 rounded font-mono text-mono-sm border transition-colors duration-state-change ${
                idx === unitIdx
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {u.label}
            </button>
          ))}
        </div>
      </div>

      <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
        <QuantitySelector
          quantity={qty}
          disabled={isOut}
          onDecrement={() => setQty((prev) => Math.max(1, prev - 1))}
          onIncrement={() => setQty((prev) => prev + 1)}
          size="card"
        />

        {isOut ? (
          <button
            type="button"
            disabled
            className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-md bg-light-surface-container-highest text-light-on-surface-variant font-body text-label-lg cursor-not-allowed"
          >
            <span>Out of Stock</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-3 py-2 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              add_shopping_cart
            </span>
            <span>Add to Cart</span>
          </button>
        )}
      </footer>
    </article>
  );
}
