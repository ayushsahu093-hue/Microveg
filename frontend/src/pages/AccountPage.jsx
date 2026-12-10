import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AnnouncementBar from '../layouts/AnnouncementBar';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import CartDrawer from '../components/cart/CartDrawer';
import Toast from '../components/common/Toast';
import { useCart } from '../contexts/CartContext';
import { useStoreUI } from '../contexts/StoreUIContext';

const ACCOUNT_TABS = [
  { id: 'profile', label: 'Profile', icon: 'person' },
  { id: 'addresses', label: 'Saved Addresses', icon: 'location_on' },
  { id: 'subscriptions', label: 'Weekly Subscriptions', icon: 'autorenew' },
  { id: 'privacy', label: 'Privacy & Terms', icon: 'verified_user' },
];

export default function AccountPage() {
  const navigate = useNavigate();
  const { itemCount, openCart } = useCart();
  const { currentLocation, hasConfiguredLocations } = useStoreUI();
  const [activeTab, setActiveTab] = useState('profile');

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
              <span className="text-light-on-surface font-medium">My Account</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pt-gutter-xs">
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  My Account
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  View your profile status, delivery area, saved addresses, and
                  account preferences.
                </p>
              </div>
              <Link
                to="/orders"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  receipt_long
                </span>
                <span>View My Orders</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Sidebar */}
            <aside className="lg:col-span-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    person
                  </span>
                </div>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Guest Shopper
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Sign-in will activate once backend auth is connected
                  </p>
                </div>
              </div>

              <nav aria-label="Account sections" className="flex flex-col gap-gutter-xs">
                {ACCOUNT_TABS.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-gutter-sm px-3 py-2.5 rounded-md font-body text-label-lg text-left transition-colors duration-state-change ${
                        isSelected
                          ? 'bg-light-secondary-container text-light-primary'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {tab.icon}
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}

                <Link
                  to="/orders"
                  className="w-full flex items-center gap-gutter-sm px-3 py-2.5 rounded-md font-body text-label-lg text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    receipt_long
                  </span>
                  <span>Order History</span>
                </Link>
              </nav>

              <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Current Basket
                </span>
                <button
                  type="button"
                  onClick={openCart}
                  className="font-body text-label-md text-light-primary hover:underline"
                >
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
                </button>
              </div>
            </aside>

            {/* Right Detail Panel */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              {activeTab === 'profile' ? (
                <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                    <h2 className="font-headline text-headline-sm text-light-on-surface">
                      Profile Overview
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm">
                      Guest Mode
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md">
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        Account Status
                      </p>
                      <p className="font-title text-title-md text-light-on-surface mt-1">
                        Browsing without login
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        Your shopping basket is saved locally in this browser.
                      </p>
                    </div>

                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md">
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        Selected Delivery Area
                      </p>
                      <p className="font-title text-title-md text-light-on-surface mt-1">
                        {currentLocation}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        {hasConfiguredLocations
                          ? 'Active configured service area'
                          : 'Enter your full delivery address during checkout'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    <Link
                      to="/shop"
                      className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                    >
                      <span>Shop Fresh Vegetables</span>
                    </Link>
                    <Link
                      to="/checkout"
                      className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change"
                    >
                      <span>Go to Checkout</span>
                    </Link>
                  </div>
                </section>
              ) : null}

              {activeTab === 'addresses' ? (
                <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                    <h2 className="font-headline text-headline-sm text-light-on-surface">
                      Saved Addresses
                    </h2>
                  </div>
                  <div className="rounded-lg bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[36px] text-light-primary"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <p className="font-title text-title-md text-light-on-surface">
                      No saved addresses yet
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                      Saved delivery addresses will be stored once customer login and
                      backend address management are connected. You can enter any
                      delivery address directly on the Checkout page.
                    </p>
                    <Link
                      to="/checkout"
                      className="mt-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                    >
                      Enter Address at Checkout
                    </Link>
                  </div>
                </section>
              ) : null}

              {activeTab === 'subscriptions' ? (
                <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                    <h2 className="font-headline text-headline-sm text-light-on-surface">
                      Weekly Subscriptions
                    </h2>
                  </div>
                  <div className="rounded-lg bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[36px] text-light-primary"
                      aria-hidden="true"
                    >
                      eco
                    </span>
                    <p className="font-title text-title-md text-light-on-surface">
                      No active weekly vegetable boxes
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                      Recurring morning harvest deliveries will appear here once
                      subscriptions are enabled. For now, you can order the Family
                      Sabzi Harvest Box from Today&apos;s Offers.
                    </p>
                    <Link
                      to="/#offers"
                      className="mt-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                    >
                      View Family Harvest Box
                    </Link>
                  </div>
                </section>
              ) : null}

              {activeTab === 'privacy' ? (
                <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                    <h2 className="font-headline text-headline-sm text-light-on-surface">
                      Privacy &amp; Service Guarantees
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
                      <p className="font-title text-title-md text-light-on-surface">
                        Freshness &amp; Replacement
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Hand-graded daily produce with no-questions-asked instant
                        replacement if you are not satisfied.
                      </p>
                    </div>
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
                      <p className="font-title text-title-md text-light-on-surface">
                        Customer Support
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Support available 6 AM – 10 PM · +91 80 4123 7890 ·
                        care@microveg.in
                      </p>
                    </div>
                  </div>
                </section>
              ) : null}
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
