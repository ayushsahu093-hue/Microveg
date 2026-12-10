export default function CategoryCard({ category, onSelect }) {
  const href = category.isOfferLink ? '#offers' : '#collection';

  const handleClick = (e) => {
    if (onSelect) {
      e.preventDefault();
      onSelect(category);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm flex flex-col items-center text-center gap-gutter-sm hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change"
    >
      <div className="w-full aspect-square rounded-md overflow-hidden bg-light-surface-container-low">
        <img
          src={category.image}
          alt={category.alt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="px-1 pb-1 flex flex-col gap-0.5">
        <h3 className="font-title text-title-md text-light-on-surface">
          {category.title}
        </h3>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          {category.subtitle}
        </p>
      </div>
    </a>
  );
}
