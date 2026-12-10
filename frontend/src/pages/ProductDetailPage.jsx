import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AnnouncementBar from '../layouts/AnnouncementBar';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import QuantitySelector from '../components/common/QuantitySelector';
import CartDrawer from '../components/cart/CartDrawer';
import Toast from '../components/common/Toast';
import { PRODUCTS } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { useStoreUI } from '../contexts/StoreUIContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showToast } = useStoreUI();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === id) || PRODUCTS[0],
    [id]
  );

  // Preserve Stitch PDP order (smallest pack first, 1 kg selected by default when 3 options exist)
  const displayUnits = useMemo(() => {
    if (product.id === 'tomatoes') {
      return [...product.units].slice().reverse();
    }
    return product.units;
  }, [product]);

  const defaultWeightIdx = product.id === 'tomatoes' ? 2 : 0;
  const [selectedWeightIdx, setSelectedWeightIdx] = useState(defaultWeightIdx);
  const [pdpQty, setPdpQty] = useState(1);

  useEffect(() => {
    setSelectedWeightIdx(product.id === 'tomatoes' ? 2 : 0);
    setPdpQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const activeUnit = displayUnits[selectedWeightIdx] || displayUnits[0];
  const isOut = product.stock === 'Out of Stock';
  const savings = activeUnit.original
    ? activeUnit.original - activeUnit.price
    : 0;

  const relatedProducts = useMemo(() => {
    const ids = product.relatedIds || ['onions', 'potatoes', 'spinach', 'coriander'];
    return ids
      .map((relId) => PRODUCTS.find((p) => p.id === relId))
      .filter(Boolean)
      .slice(0, 4);
  }, [product]);

  const handleAddPdpToCart = () => {
    if (isOut) return;
    addItem({
      id: product.id,
      name: product.name,
      unit: activeUnit.label,
      price: activeUnit.price,
      qty: pdpQty,
      image: product.image,
    });
    showToast(`Added ${pdpQty} × ${product.name} (${activeUnit.label}) to cart`);
  };

  const handleAddRelated = (rel) => {
    if (rel.stock === 'Out of Stock') return;
    const u = rel.units[0];
    addItem({
      id: rel.id,
      name: rel.name,
      unit: u.label,
      price: u.price,
      qty: 1,
      image: rel.image,
    });
    showToast(`Added ${rel.name} (${u.label}) to cart`);
  };

  const sourcing = product.sourcing || {
    harvested: '5:15 AM · Delivered within 4 hrs',
    origin: 'Local Partner Farm',
    storage: 'Best stored cool and dry',
    quality: 'Triple-graded · Instant replacement',
  };

  const descriptionText =
    product.description ||
    `Freshly harvested ${product.name} hand-sorted every morning for peak freshness and clean pack weight.`;

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />

      <Header
        activeCategory={product.category}
        onSelectCategory={(cat) =>
          cat === 'all' ? navigate('/shop') : navigate(`/category/${cat}`)
        }
        onOffersClick={() => navigate('/#offers')}
        onSearchSubmit={() => navigate('/shop')}
      />

      <main id="top" className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
          >
            <Link to="/" className="hover:text-light-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/shop" className="hover:text-light-primary">
              All Vegetables
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">{product.name}</span>
          </nav>
        </div>

        {/* Product Detail Main Section */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Large High-Quality Product Image */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="relative rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden aspect-square">
                <img
                  src={product.detailImage || product.image}
                  alt={product.imageAlt || product.name}
                  className={`w-full h-full object-cover ${
                    isOut ? 'grayscale opacity-75' : ''
                  }`}
                />
                {product.discount ? (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-leaf-accent text-light-on-surface font-body text-label-md">
                    {product.discount}
                  </span>
                ) : null}
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
                  <span
                    className="w-2 h-2 rounded-full bg-success"
                    aria-hidden="true"
                  />
                  Morning Harvest
                </span>
              </div>
            </div>

            {/* Right: Product Info, Weight Options, Qty, Add to Cart, Freshness Info */}
            <div className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-body text-label-sm ${
                      isOut
                        ? 'bg-light-error-container text-light-on-error-container'
                        : 'bg-light-secondary-container text-light-on-secondary-container'
                    }`}
                  >
                    {product.stockDetail || product.stock}
                  </span>
                  {product.sku ? (
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      SKU: {product.sku}
                    </span>
                  ) : null}
                </div>

                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  {product.pdpTitle || product.name}
                </h1>

                <div className="flex flex-wrap items-baseline gap-gutter-sm pt-1">
                  <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                    ₹{activeUnit.price}
                  </span>
                  {activeUnit.original ? (
                    <span className="font-body text-body-lg text-light-on-surface-variant line-through tabular-nums">
                      ₹{activeUnit.original}
                    </span>
                  ) : null}
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    / {activeUnit.label}
                  </span>
                  {savings > 0 ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm">
                      Save ₹{savings}
                    </span>
                  ) : null}
                </div>

                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {product.taxNote || 'Inclusive of all taxes'}
                </p>
              </div>

              {/* Weight Selection Options */}
              <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-light-on-surface">
                    Select Pack Weight
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Hand-weighed &amp; sealed
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-gutter-sm">
                  {displayUnits.map((u, idx) => {
                    const isSelected = idx === selectedWeightIdx;
                    return (
                      <button
                        key={u.label}
                        type="button"
                        disabled={isOut}
                        onClick={() => setSelectedWeightIdx(idx)}
                        className={
                          isSelected
                            ? 'rounded-md border-2 border-light-primary bg-light-secondary-container p-3 flex flex-col items-center gap-0.5 text-center transition-colors duration-state-change'
                            : 'rounded-md border border-light-outline-variant bg-light-surface-container-low p-3 flex flex-col items-center gap-0.5 text-center hover:border-light-primary transition-colors duration-state-change'
                        }
                      >
                        <span
                          className={`font-mono text-mono-sm ${
                            isSelected ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          {u.label}
                        </span>
                        <span
                          className={`font-title text-title-md tabular-nums ${
                            isSelected ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          ₹{u.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Selector & Add to Cart */}
              <div className="flex flex-wrap items-center gap-gutter-md">
                <QuantitySelector
                  quantity={pdpQty}
                  disabled={isOut}
                  onDecrement={() => setPdpQty((prev) => Math.max(1, prev - 1))}
                  onIncrement={() => setPdpQty((prev) => prev + 1)}
                  size="pdp"
                />

                {isOut ? (
                  <button
                    type="button"
                    disabled
                    className="flex-1 min-w-[200px] h-12 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg rounded-md bg-light-surface-container-highest text-light-on-surface-variant font-body text-label-lg cursor-not-allowed"
                  >
                    <span>Out of Stock</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddPdpToCart}
                    className="flex-1 min-w-[200px] h-12 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      aria-hidden="true"
                    >
                      shopping_basket
                    </span>
                    <span>Add to Cart · ₹{activeUnit.price * pdpQty}</span>
                  </button>
                )}
              </div>

              {/* Product Description */}
              <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                <h2 className="font-title text-title-md text-light-on-surface">
                  About This Produce
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {descriptionText}
                </p>
              </div>

              {/* Freshness & Sourcing Information */}
              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary mt-0.5"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div>
                    <p className="font-body text-label-md text-light-on-surface">
                      Harvested Today
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {sourcing.harvested}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary mt-0.5"
                    aria-hidden="true"
                  >
                    agriculture
                  </span>
                  <div>
                    <p className="font-body text-label-md text-light-on-surface">
                      Farm Origin
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {sourcing.origin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary mt-0.5"
                    aria-hidden="true"
                  >
                    kitchen
                  </span>
                  <div>
                    <p className="font-body text-label-md text-light-on-surface">
                      Storage &amp; Shelf Life
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {sourcing.storage}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary mt-0.5"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <div>
                    <p className="font-body text-label-md text-light-on-surface">
                      Quality Promise
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {sourcing.quality}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Vegetables */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-section border-t border-light-outline-variant">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Frequently Bought Together
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Complete your daily sabzi basket
              </p>
            </div>
            <Link
              to="/shop"
              className="font-body text-label-lg text-light-primary hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {relatedProducts.map((rel) => {
              const u = rel.units[0];
              return (
                <article
                  key={rel.id}
                  className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm hover:border-light-primary transition-colors duration-state-change"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <Link
                      to={`/product/${rel.id}`}
                      className="relative rounded-md bg-light-surface-container-low overflow-hidden aspect-square block"
                    >
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover"
                      />
                      {rel.discount ? (
                        <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-leaf-accent text-light-on-surface font-body text-label-sm">
                          {rel.discount}
                        </span>
                      ) : null}
                    </Link>
                    <Link
                      to={`/product/${rel.id}`}
                      className="font-title text-title-md text-light-on-surface hover:text-light-primary"
                    >
                      {rel.name}
                    </Link>
                    <div className="flex items-baseline gap-gutter-sm">
                      <span className="font-title text-title-lg text-light-on-surface tabular-nums">
                        ₹{u.price}
                      </span>
                      {u.original ? (
                        <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                          ₹{u.original}
                        </span>
                      ) : null}
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        / {u.label}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddRelated(rel)}
                    className="w-full py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change flex items-center justify-center gap-gutter-xs"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      add_shopping_cart
                    </span>
                    <span>Add to Cart</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer
        onSelectCategory={(cat) =>
          cat === 'all' ? navigate('/shop') : navigate(`/category/${cat}`)
        }
      />

      <CartDrawer />
      <Toast />
    </div>
  );
}
