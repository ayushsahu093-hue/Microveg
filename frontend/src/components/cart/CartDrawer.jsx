import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import QuantitySelector from '../common/QuantitySelector';

export default function CartDrawer({ onCheckout }) {
  const navigate = useNavigate();
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    remainingForFreeShipping,
  } = useCart();

  if (!isCartOpen) return null;

  const handleProceed = () => {
    closeCart();
    if (onCheckout) {
      onCheckout();
    } else {
      navigate('/checkout');
    }
  };

  return (
    <div
      id="cart-drawer"
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="fixed inset-0 bg-light-on-surface/40"
        onClick={closeCart}
      />
      <aside className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant flex flex-col justify-between z-10">
        <div className="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              Your MicroVeg Basket
            </h2>
            <p className="font-body text-body-sm text-light-primary">
              {remainingForFreeShipping === 0
                ? 'You unlocked free morning delivery!'
                : `Add ₹${remainingForFreeShipping} more for free morning delivery`}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface hover:bg-light-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {items.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-xl">
              Your basket is empty. Add fresh vegetables to begin.
            </p>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${item.unit}`}
                className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-md object-cover bg-light-surface-container-low shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-light-on-surface">
                    {item.name}
                  </p>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant">
                    {item.unit} · ₹{item.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    className="font-body text-body-sm text-light-error hover:underline mt-0.5"
                  >
                    Remove
                  </button>
                </div>
                <QuantitySelector
                  quantity={item.qty}
                  onDecrement={() => updateQuantity(idx, -1)}
                  onIncrement={() => updateQuantity(idx, 1)}
                  size="cart"
                />
              </div>
            ))
          )}
        </div>

        <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-light-on-surface">
              Subtotal
            </span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              ₹{subtotal}
            </span>
          </div>
          <button
            type="button"
            onClick={handleProceed}
            disabled={items.length === 0}
            className="w-full py-3 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change disabled:bg-light-surface-container-highest disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
          >
            <span>Proceed to Checkout</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
