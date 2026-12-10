import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AnnouncementBar from '../layouts/AnnouncementBar';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import CategoryCard from '../components/catalog/CategoryCard';
import ProductGrid from '../components/catalog/ProductGrid';
import FilterSidebar from '../components/catalog/FilterSidebar';
import CartDrawer from '../components/cart/CartDrawer';
import Toast from '../components/common/Toast';
import {
  HARVEST_BOX_OFFER,
  HERO_BANNER,
  PRODUCTS,
  STOREFRONT_CATEGORIES,
  TESTIMONIALS,
  TRUST_FEATURES,
} from '../data/products';
import { useCart } from '../contexts/CartContext';
import { useStoreUI } from '../contexts/StoreUIContext';

export default function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    if (location.hash === '#offers') {
      const el = document.getElementById('offers');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const { addItem } = useCart();
  const { searchQuery, setSearchQuery, showToast } = useStoreUI();

  const bestSellers = useMemo(
    () => PRODUCTS.filter((p) => p.bestseller),
    []
  );

  const freshArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.freshArrival),
    []
  );

  const storefrontCollection = useMemo(
    () => PRODUCTS.filter((p) => p.featuredInStorefront),
    []
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = storefrontCollection.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (inStockOnly && p.stock !== 'In Stock') return false;
      if (query && !p.name.toLowerCase().includes(query)) return false;
      if (
        selectedUnits.length > 0 &&
        !p.units.some((u) => selectedUnits.includes(u.label))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.units[0].price - b.units[0].price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.units[0].price - a.units[0].price);
    } else if (sortBy === 'bestselling') {
      list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    }

    return list;
  }, [storefrontCollection, activeCategory, inStockOnly, searchQuery, selectedUnits, sortBy]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    scrollToSection('collection');
  };

  const handleCategoryCardSelect = (category) => {
    if (category.isOfferLink) {
      scrollToSection('offers');
    } else {
      handleSelectCategory(category.id);
    }
  };

  const handleToggleUnit = (unitLabel) => {
    setSelectedUnits((prev) =>
      prev.includes(unitLabel)
        ? prev.filter((u) => u !== unitLabel)
        : [...prev, unitLabel]
    );
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setInStockOnly(false);
    setSelectedUnits([]);
  };

  const handleAddHarvestBox = () => {
    addItem({
      id: HARVEST_BOX_OFFER.id,
      name: HARVEST_BOX_OFFER.name,
      unit: HARVEST_BOX_OFFER.unit,
      price: HARVEST_BOX_OFFER.price,
      qty: 1,
      image: HARVEST_BOX_OFFER.image,
    });
    showToast(`Added ${HARVEST_BOX_OFFER.name} to cart`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />

      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onOffersClick={() => scrollToSection('offers')}
        onSearchSubmit={() => scrollToSection('collection')}
      />

      <main id="top" className="flex-1">
        {/* 4. Hero Banner */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg pb-gutter-xl">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-gutter-lg lg:p-gutter-xl flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
                <span
                  className="material-symbols-outlined text-[16px] text-light-primary"
                  aria-hidden="true"
                >
                  eco
                </span>
                {HERO_BANNER.badge}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                {HERO_BANNER.title}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                {HERO_BANNER.description}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#collection"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('collection');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span>Shop Fresh Harvest</span>
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>
                <a
                  href="#offers"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('offers');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change"
                >
                  <span>View Weekly Combos</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 h-full min-h-[280px] lg:min-h-[400px] bg-light-surface-container-low">
              <img
                src={HERO_BANNER.image}
                alt={HERO_BANNER.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 5. Shop by Category */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pb-section">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Shop by Category
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hand-sorted every morning for peak freshness
              </p>
            </div>
            <Link
              to="/shop"
              className="font-body text-label-lg text-light-primary hover:underline"
            >
              Browse All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md items-stretch">
            {STOREFRONT_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onSelect={handleCategoryCardSelect}
              />
            ))}
          </div>
        </section>

        {/* 6. Best-Selling Vegetables */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pb-section">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Best-Selling Vegetables
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Most ordered kitchen staples across your neighbourhood
              </p>
            </div>
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                setSortBy('bestselling');
                scrollToSection('collection');
              }}
              className="font-body text-label-lg text-light-primary hover:underline"
            >
              See All Best Sellers
            </a>
          </div>

          <ProductGrid
            products={bestSellers}
            useStorefrontStockBadge
            onProductClick={(product) => navigate(`/product/${product.id}`)}
            columnsClass="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
          />
        </section>

        {/* 7. Special Offers Banner */}
        <section
          id="offers"
          className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pb-section"
        >
          <div className="rounded-xl bg-light-primary text-light-on-primary overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col items-start gap-gutter-md">
              <span className="px-3 py-1 rounded-full bg-leaf-accent text-light-on-surface font-body text-label-md">
                {HARVEST_BOX_OFFER.badge}
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary text-balance">
                {HARVEST_BOX_OFFER.headline}
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/90 max-w-prose">
                {HARVEST_BOX_OFFER.description}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <div className="flex items-baseline gap-gutter-sm">
                  <span className="font-headline text-headline-md text-light-on-primary tabular-nums">
                    ₹{HARVEST_BOX_OFFER.price}
                  </span>
                  <span className="font-body text-body-md text-light-on-primary/75 line-through tabular-nums">
                    ₹{HARVEST_BOX_OFFER.original}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAddHarvestBox}
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-leaf-accent text-light-on-surface font-body text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    add_shopping_cart
                  </span>
                  <span>Add Box to Cart</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 h-full min-h-[240px] bg-light-primary-container">
              <img
                src={HARVEST_BOX_OFFER.image}
                alt={HARVEST_BOX_OFFER.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 8. Fresh Arrivals */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pb-section">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Fresh Arrivals This Morning
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Just unloaded from local farms at 5:30 AM
              </p>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
              <span
                className="w-2 h-2 rounded-full bg-success"
                aria-hidden="true"
              />
              Harvested Today
            </span>
          </div>

          <ProductGrid
            products={freshArrivals}
            useStorefrontStockBadge
            onProductClick={(product) => navigate(`/product/${product.id}`)}
            columnsClass="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
          />
        </section>

        {/* 9. Full Product Collection */}
        <section
          id="collection"
          className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin pb-section"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg pb-gutter-md border-b border-light-outline-variant">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Fresh Vegetable Collection
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Showing {filteredProducts.length} fresh vegetable
                {filteredProducts.length === 1 ? '' : 's'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <label
                htmlFor="sort-select"
                className="font-body text-label-md text-light-on-surface-variant"
              >
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
              >
                <option value="featured">Featured</option>
                <option value="bestselling">Best Selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <FilterSidebar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              selectedUnits={selectedUnits}
              onToggleUnit={handleToggleUnit}
              inStockOnly={inStockOnly}
              onToggleInStock={setInStockOnly}
              onResetFilters={handleResetFilters}
            />

            <ProductGrid
              products={filteredProducts}
              useStorefrontStockBadge
              onResetFilters={handleResetFilters}
              onProductClick={(product) => navigate(`/product/${product.id}`)}
              columnsClass="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch"
            />
          </div>
        </section>

        {/* 10. Why Choose MicroVeg (Trust & Quality) */}
        <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
          <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin">
            <div className="mb-gutter-xl max-w-2xl">
              <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
                Why Households Choose MicroVeg
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Freshness you can see and taste—backed by transparent sourcing
                from local Indian farms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {TRUST_FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <div className="w-12 h-12 rounded-md bg-light-secondary-container flex items-center justify-center text-light-primary">
                    <span className="material-symbols-outlined text-[24px]">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Customer Testimonials */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-section">
          <div className="mb-gutter-xl">
            <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
              Loved by Local Families
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Real feedback from daily MicroVeg shoppers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.author}
                className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div
                    className="flex items-center gap-1 text-light-primary"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[18px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface">
                    {review.quote}
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <p className="font-title text-title-md text-light-on-surface">
                    {review.author}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {review.meta}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer onSelectCategory={handleSelectCategory} />
      <CartDrawer />
      <Toast />
    </div>
  );
}
