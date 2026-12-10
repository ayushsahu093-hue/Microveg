import { useStoreUI } from '../contexts/StoreUIContext';

export default function SearchBar({ onSearchSubmit, placeholder }) {
  const { searchQuery, setSearchQuery } = useStoreUI();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery);
    }
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="order-last lg:order-none w-full lg:flex-1 lg:max-w-xl flex items-center rounded-md bg-light-surface-container-lowest border border-light-outline-variant focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20 overflow-hidden"
    >
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search fresh vegetables"
        placeholder={
          placeholder || 'Search tomatoes, palak, bhindi, coriander, onions...'
        }
        className="w-full bg-transparent border-none px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="inline-flex items-center justify-center px-gutter-md py-2.5 bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
      >
        <span className="material-symbols-outlined text-[20px]">search</span>
      </button>
    </form>
  );
}
