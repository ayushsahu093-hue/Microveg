import { useStoreUI } from '../../contexts/StoreUIContext';

export default function Toast() {
  const { toast } = useStoreUI();

  if (!toast.visible) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-inverse-surface text-light-inverse-on-surface shadow-lg"
    >
      <span
        className="material-symbols-outlined text-[20px] text-leaf-accent"
        aria-hidden="true"
      >
        check_circle
      </span>
      <span className="font-body text-label-lg">{toast.message}</span>
    </div>
  );
}
