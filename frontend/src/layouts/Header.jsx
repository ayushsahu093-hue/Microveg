import { Link, useNavigate } from 'react-router-dom';
import microvegLogo from '../assets/images/microveg-logo.png';
import { useCart } from '../contexts/CartContext';
import { useStoreUI } from '../contexts/StoreUIContext';
import CategoryNav from './CategoryNav';
import SearchBar from './SearchBar';

export default function Header({
  activeCategory = 'all',
  onSelectCategory,
  onOffersClick,
  onSearchSubmit,
  onAccountClick,
}) {
  const navigate = useNavigate();
  const { itemCount, openCart } = useCart();
  const { currentLocation, cycleLocation } = useStoreUI();

  const handleAccount = () => {
    if (onAccountClick) {
      onAccountClick();
    } else {
      navigate('/account');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-3 flex flex-wrap items-center justify-between gap-gutter-md">
        {/* Logo + Location Selector */}
        <div className="flex items-center gap-gutter-md lg:gap-gutter-lg">
          <Link
            to="/"
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <img
              src={microvegLogo}
              alt="MicroVeg Logo"
              className="h-11 w-11 object-contain rounded"
            />
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-light-primary leading-none">
                MicroVeg
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Farm Fresh Local
              </span>
            </div>
          </Link>

          {/* Configurable Delivery Location Selector */}
          <button
            type="button"
            onClick={cycleLocation}
            className="hidden sm:inline-flex items-center gap-gutter-xs px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[18px] text-light-primary"
              aria-hidden="true"
            >
              location_on
            </span>
            <div className="flex flex-col items-start text-left">
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Delivering to
              </span>
              <span className="font-body text-label-md text-light-on-surface">
                {currentLocation}
              </span>
            </div>
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant"
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>
        </div>

        {/* Prominent Search Bar */}
        <SearchBar onSearchSubmit={onSearchSubmit} />

        {/* Account & Cart Actions */}
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleAccount}
            className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface"
              aria-hidden="true"
            >
              person
            </span>
            <span className="hidden md:inline font-body text-label-lg">
              Account
            </span>
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              shopping_basket
            </span>
            <span className="font-body text-label-lg">Cart</span>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-leaf-accent text-light-on-surface font-body text-label-sm tabular-nums"
            >
              <span>{itemCount}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Category Navigation Bar */}
      <CategoryNav
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
        onOffersClick={onOffersClick}
      />
    </header>
  );
}
