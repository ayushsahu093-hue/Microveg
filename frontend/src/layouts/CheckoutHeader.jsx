import { Link } from 'react-router-dom';
import microvegLogo from '../assets/images/microveg-logo.png';

export default function CheckoutHeader() {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant py-3 px-gutter-md lg:px-page-margin">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <Link
            to="/"
            className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant hover:text-light-primary font-body text-label-lg transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span className="hidden sm:inline">Back to Store</span>
          </Link>
          <div className="h-5 w-px bg-light-outline-variant hidden sm:block" />
          <Link to="/" className="flex items-center gap-gutter-sm">
            <img
              src={microvegLogo}
              alt="MicroVeg Logo"
              className="h-9 w-9 object-contain rounded"
            />
            <span className="font-headline text-headline-sm text-light-primary">
              MicroVeg
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-gutter-xs text-light-primary">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            lock
          </span>
          <span className="font-body text-label-md">Secure Checkout</span>
        </div>
      </div>
    </header>
  );
}
