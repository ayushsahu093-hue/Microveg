export default function QuantitySelector({
  quantity,
  onDecrement,
  onIncrement,
  disabled = false,
  size = 'card',
}) {
  if (size === 'cart') {
    return (
      <div className="inline-flex items-center rounded border border-light-outline-variant bg-light-surface-container-low">
        <button
          type="button"
          onClick={onDecrement}
          aria-label="Remove one"
          className="w-7 h-7 flex items-center justify-center text-light-on-surface"
        >
          -
        </button>
        <span className="w-6 text-center font-body text-label-md tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          onClick={onIncrement}
          aria-label="Add one"
          className="w-7 h-7 flex items-center justify-center text-light-on-surface"
        >
          +
        </button>
      </div>
    );
  }

  if (size === 'pdp') {
    return (
      <div className="inline-flex items-center rounded-md border border-light-outline-variant bg-light-surface-container-low">
        <button
          type="button"
          disabled={disabled}
          onClick={onDecrement}
          aria-label="Decrease quantity"
          className="w-11 h-12 flex items-center justify-center text-light-on-surface hover:bg-light-surface-variant rounded-l-md disabled:opacity-40"
        >
          <span className="material-symbols-outlined text-[20px]">remove</span>
        </button>
        <span className="w-10 text-center font-title text-title-md text-light-on-surface tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          disabled={disabled}
          onClick={onIncrement}
          aria-label="Increase quantity"
          className="w-11 h-12 flex items-center justify-center text-light-on-surface hover:bg-light-surface-variant rounded-r-md disabled:opacity-40"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center rounded-md border border-light-outline-variant bg-light-surface-container-low">
      <button
        type="button"
        disabled={disabled}
        onClick={onDecrement}
        aria-label="Decrease quantity"
        className="w-8 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-variant rounded-l-md disabled:opacity-40"
      >
        <span className="material-symbols-outlined text-[16px]">remove</span>
      </button>
      <span className="w-7 text-center font-body text-label-md text-light-on-surface tabular-nums">
        {quantity}
      </span>
      <button
        type="button"
        disabled={disabled}
        onClick={onIncrement}
        aria-label="Increase quantity"
        className="w-8 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-variant rounded-r-md disabled:opacity-40"
      >
        <span className="material-symbols-outlined text-[16px]">add</span>
      </button>
    </div>
  );
}
