import { Link, useNavigate } from 'react-router-dom';
import AnnouncementBar from '../layouts/AnnouncementBar';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import CartDrawer from '../components/cart/CartDrawer';
import Toast from '../components/common/Toast';

export default function ComingSoonPage({
  title = 'Coming Soon',
  description = 'This MicroVeg section is currently being prepared and will be available soon.',
  icon = 'eco',
}) {
  const navigate = useNavigate();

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

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-gutter-md lg:px-page-margin py-section flex items-center justify-center">
        <div className="max-w-lg w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
              {icon}
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
            Coming Soon
          </span>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            {title}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span>Browse Vegetables</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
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
