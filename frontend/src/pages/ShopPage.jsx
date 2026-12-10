import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AnnouncementBar from '../layouts/AnnouncementBar';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import FilterSidebar from '../components/catalog/FilterSidebar';
import MobileFilterDrawer from '../components/catalog/MobileFilterDrawer';
import ProductGrid from '../components/catalog/ProductGrid';
import CartDrawer from '../components/cart/CartDrawer';
import Toast from '../components/common/Toast';
import { PRODUCTS } from '../data/products';
import { useStoreUI } from '../contexts/StoreUIContext';

const CATEGORY_TITLES = {
  all: 'All Vegetables',
  daily: 'Daily Essentials',
  leafy: 'Leafy Greens',
  gourds: 'Gourds & Pods',
  roots: 'Roots & Tubers',
  herbs: 'Fresh Herbs',
};

const PRICE_LABELS = {
  under30: 'Under ₹30',
  '30to50': '₹30 – ₹50',
  above50: 'Above ₹50',
};

export default function ShopPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useStoreUI();

  const [activeCategory, setActiveCategory] = useState(slug || 'all');
  const [activePrice, setActivePrice] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [outOfStockOnly, setOutOfStockOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (slug) {
      setActiveCategory(slug);
    } else {
      setActiveCategory('all');
    }
  }, [slug]);

  const categoryCounts = useMemo(() => {
    const counts = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const stockCounts = useMemo(() => {
    const inStock = PRODUCTS.filter((p) => p.stock === 'In Stock').length;
    const outStock = PRODUCTS.filter((p) => p.stock === 'Out of Stock').length;
    return { inStock, outStock };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      if (
        selectedUnits.length > 0 &&
        !p.units.some((u) => selectedUnits.includes(u.label))
      ) {
        return false;
      }
      const basePrice = p.units[0].price;
      if (activePrice === 'under30' && basePrice >= 30) return false;
      if (activePrice === '30to50' && (basePrice < 30 || basePrice > 50)) return false;
      if (activePrice === 'above50' && basePrice <= 50) return false;
      if (inStockOnly && !outOfStockOnly && p.stock !== 'In Stock') return false;
      if (outOfStockOnly && !inStockOnly && p.stock !== 'Out of Stock') return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.units[0].price - b.units[0].price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.units[0].price - a.units[0].price);
    } else if (sortBy === 'alpha-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'bestselling') {
      list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    }

    return list;
  }, [
    activeCategory,
    activePrice,
    inStockOnly,
    outOfStockOnly,
    searchQuery,
    selectedUnits,
    sortBy,
  ]);

  const handleToggleUnit = (unitLabel) => {
    setSelectedUnits((prev) =>
      prev.includes(unitLabel)
        ? prev.filter((u) => u !== unitLabel)
        : [...prev, unitLabel]
    );
  };

  const handleResetAll = () => {
    setActiveCategory('all');
    setActivePrice('all');
    setSearchQuery('');
    setSortBy('featured');
    setInStockOnly(false);
    setOutOfStockOnly(false);
    setSelectedUnits([]);
    if (slug) navigate('/shop');
  };

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'all') {
      navigate('/shop');
    } else {
      navigate(`/category/${cat}`);
    }
  };

  const activeChips = [];
  if (activeCategory !== 'all') {
    activeChips.push({
      key: 'cat',
      label: `Category: ${CATEGORY_TITLES[activeCategory] || activeCategory}`,
      onClear: () => handleSelectCategory('all'),
    });
  }
  if (activePrice !== 'all') {
    activeChips.push({
      key: 'price',
      label: `Price: ${PRICE_LABELS[activePrice] || activePrice}`,
      onClear: () => setActivePrice('all'),
    });
  }

  const pageHeading = CATEGORY_TITLES[activeCategory] || 'All Vegetables';

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />

      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onOffersClick={() => navigate('/#offers')}
        onSearchSubmit={() => {
          const el = document.getElementById('collection-top');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main id="top" className="flex-1">
        {/* Breadcrumb & Collection Header */}
        <section
          id="collection-top"
          className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-lg"
        >
          <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xs">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
            >
              <Link to="/" className="hover:text-light-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              {activeCategory !== 'all' ? (
                <>
                  <Link to="/shop" className="hover:text-light-primary">
                    All Vegetables
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span className="text-light-on-surface font-medium">
                    {pageHeading}
                  </span>
                </>
              ) : (
                <span className="text-light-on-surface font-medium">
                  All Vegetables
                </span>
              )}
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pt-gutter-xs">
              <div className="max-w-2xl">
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  {pageHeading}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Browse today&apos;s farm-fresh harvest—hand-sorted leafy greens,
                  daily kitchen staples, gourds, and aromatic herbs packed in 250g,
                  500g, and 1 kg units.
                </p>
              </div>
              <p className="font-body text-label-lg text-light-primary tabular-nums shrink-0">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </p>
            </div>
          </div>
        </section>

        {/* Collection Body: Left Filter Sidebar + Toolbar + Grid */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <FilterSidebar
              variant="collection"
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              activePrice={activePrice}
              onSelectPrice={setActivePrice}
              selectedUnits={selectedUnits}
              onToggleUnit={handleToggleUnit}
              inStockOnly={inStockOnly}
              onToggleInStock={setInStockOnly}
              outOfStockOnly={outOfStockOnly}
              onToggleOutOfStock={setOutOfStockOnly}
              onResetFilters={handleResetAll}
              categoryCounts={categoryCounts}
              stockCounts={stockCounts}
            />

            <div className="lg:col-span-9 flex flex-col gap-gutter-lg">
              {/* Top Toolbar */}
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden inline-flex items-center gap-gutter-xs px-3 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      tune
                    </span>
                    <span>Filters</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    {activeChips.map((chip) => (
                      <span
                        key={chip.key}
                        className="inline-flex items-center gap-1 pl-3 pr-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md"
                      >
                        <span>{chip.label}</span>
                        <button
                          type="button"
                          onClick={chip.onClear}
                          aria-label="Remove filter"
                          className="rounded-full hover:bg-light-surface-variant p-0.5"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            close
                          </span>
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm ml-auto">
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
                    <option value="alpha-asc">Alphabetically, A-Z</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <ProductGrid
                products={filteredProducts}
                emptyTitle="No vegetables match these filters"
                emptyButtonLabel="Reset All Filters"
                onResetFilters={handleResetAll}
                onProductClick={(product) => navigate(`/product/${product.id}`)}
                columnsClass="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        activePrice={activePrice}
        onSelectPrice={setActivePrice}
        onResetAll={handleResetAll}
      />

      <CartDrawer />
      <Toast />
    </div>
  );
}
