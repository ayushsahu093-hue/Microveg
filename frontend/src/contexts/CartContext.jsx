import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_CART_ITEMS, PRODUCT_IMAGE_MAP } from '../data/products';

const CART_STORAGE_KEY = 'microveg_cart_v1';
const FREE_SHIPPING_THRESHOLD = 299;
const DELIVERY_FEE_BELOW_THRESHOLD = 29;

const CartContext = createContext(null);

function normalizeCartImages(items) {
  return items.map((item) => ({
    ...item,
    image: PRODUCT_IMAGE_MAP[item.id] || item.image,
  }));
}

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return normalizeCartImages(parsed);
      }
    }
  } catch {
    // Ignore storage read errors and fall back to initial cart
  }
  return INITIAL_CART_ITEMS;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const addItem = ({ id, name, unit, price, qty = 1, image }) => {
    const resolvedImage = PRODUCT_IMAGE_MAP[id] || image;
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === id && item.unit === unit);
      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, qty: item.qty + qty, image: resolvedImage }
            : item
        );
      }
      return [...prev, { id, name, unit, price, qty, image: resolvedImage }];
    });
  };

  const updateQuantity = (index, delta) => {
    setItems((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const clearCart = () => {
    setItems([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const deliveryFee =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE_BELOW_THRESHOLD;
    const totalPayable = subtotal + deliveryFee;

    return {
      itemCount,
      subtotal,
      remainingForFreeShipping,
      deliveryFee,
      totalPayable,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    };
  }, [items]);

  const value = {
    items,
    isCartOpen,
    openCart,
    closeCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    ...summary,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
