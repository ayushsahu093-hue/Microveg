import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AnnouncementBar from '../layouts/AnnouncementBar';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import CartDrawer from '../components/cart/CartDrawer';
import Toast from '../components/common/Toast';
import { useCart } from '../contexts/CartContext';

const ORDER_FILTERS = [
  { id: 'all', label: 'All Orders' },
  { id: 'active', label: 'Active' },
  { id: 'delivered', label: 'Delivered' },
];

export default function MyOrdersPage() {
  const navigate = useNavigate();
  const { itemCount, openCart } = useCart();
  const [statusFilter, setStatusFilter] = useState('all');

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />

      <Header
        activeCategory=""
        onSelectCategory={(cat) =>
          cat === 'all' ? navigate('/shop') : navigate(`/category/${cat}`)
        }
        onOffersClick={() => navigate('/#offers')}
        onSearchSubmit={() => navigate('/shop')}
      />

      <main id="top" className="flex-1">
        {/* Breadcrumb & Page Header */}
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-lg">
          <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xs">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
            >
              <Link to="/" className="hover:text-light-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/account" className="hover:text-light-primary">
                My Account
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-light-on-surface font-medium">My Orders</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pt-gutter-xs">
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  My Orders
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Track upcoming morning delivery slots and view past vegetable
                  orders.
                </p>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  shopping_basket
                </span>
                <span>Shop Fresh Harvest</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Orders Content */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          {/* Status Filter Bar */}
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-xs">
              {ORDER_FILTERS.map((tab) => {
                const isActive = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={
                      isActive
                        ? 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md'
                        : 'px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md hover:border-light-primary'
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="font-body text-label-md text-light-on-surface-variant tabular-nums">
              Showing 0 orders
            </span>
          </div>

          {/* Empty State Card */}
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                receipt_long
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs max-w-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                No {statusFilter === 'all' ? '' : `${statusFilter} `}orders found
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Confirmed orders will appear here once customer accounts and backend
                order history are connected.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span>Browse Vegetables</span>
              </Link>
              {itemCount > 0 ? (
                <button
                  type="button"
                  onClick={openCart}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change"
                >
                  <span>Open Current Basket ({itemCount})</span>
                </button>
              ) : (
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change"
                >
                  <span>Back to Home</span>
                </Link>
              )}
            </div>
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
