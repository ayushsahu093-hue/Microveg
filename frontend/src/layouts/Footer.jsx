import { Link } from 'react-router-dom';
import microvegLogo from '../assets/images/microveg-logo.png';

export default function Footer({ onSelectCategory }) {
  const handleCategoryClick = (e, cat) => {
    if (onSelectCategory) {
      e.preventDefault();
      onSelectCategory(cat);
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant">
      {/* Trust Strip */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-md">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[24px] text-light-primary"
              aria-hidden="true"
            >
              local_shipping
            </span>
            <span className="font-body text-label-lg text-light-on-surface">
              Free Delivery Above ₹299
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[24px] text-light-primary"
              aria-hidden="true"
            >
              payments
            </span>
            <span className="font-body text-label-lg text-light-on-surface">
              UPI &amp; Cash on Delivery
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[24px] text-light-primary"
              aria-hidden="true"
            >
              assignment_return
            </span>
            <span className="font-body text-label-lg text-light-on-surface">
              No-Questions Replacement
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[24px] text-light-primary"
              aria-hidden="true"
            >
              support_agent
            </span>
            <span className="font-body text-label-lg text-light-on-surface">
              Support 6 AM – 10 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-xl">
        <div className="lg:col-span-2 flex flex-col gap-gutter-md">
          <Link to="/" className="flex items-center gap-gutter-sm w-fit">
            <img
              src={microvegLogo}
              alt="MicroVeg Logo"
              className="h-10 w-10 object-contain rounded"
            />
            <span className="font-headline text-headline-sm text-light-primary">
              MicroVeg
            </span>
          </Link>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
            Your neighbourhood fresh vegetable store—connecting local Indian farms
            directly to your kitchen table every morning.
          </p>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-light-on-surface">
              Helpline: +91 80 4123 7890 · care@microveg.in
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">
            Top Categories
          </h3>
          <Link
            to="/category/leafy"
            onClick={(e) => handleCategoryClick(e, 'leafy')}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Leafy Greens
          </Link>
          <Link
            to="/category/daily"
            onClick={(e) => handleCategoryClick(e, 'daily')}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Daily Essentials
          </Link>
          <Link
            to="/category/gourds"
            onClick={(e) => handleCategoryClick(e, 'gourds')}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Gourds &amp; Pods
          </Link>
          <Link
            to="/category/herbs"
            onClick={(e) => handleCategoryClick(e, 'herbs')}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Fresh Herbs
          </Link>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">
            Customer Care
          </h3>
          <a
            href="#top"
            onClick={scrollToTop}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Delivery Slots &amp; Zones
          </a>
          <a
            href="#top"
            onClick={scrollToTop}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Freshness Guarantee
          </a>
          <a
            href="#top"
            onClick={scrollToTop}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Refund &amp; Replacement
          </a>
          <a
            href="#top"
            onClick={scrollToTop}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Contact Support
          </a>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">
            My Account
          </h3>
          <Link
            to="/orders"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Order History
          </Link>
          <Link
            to="/account"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Saved Addresses
          </Link>
          <Link
            to="/account"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Weekly Subscriptions
          </Link>
          <Link
            to="/account"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            Privacy &amp; Terms
          </Link>
        </div>
      </div>

      <div className="border-t border-light-outline-variant py-gutter-md px-gutter-md lg:px-page-margin">
        <div className="max-w-[1320px] mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 MicroVeg Fresh Produce Pvt. Ltd. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            FSSAI Certified Local Produce Partner
          </p>
        </div>
      </div>
    </footer>
  );
}
