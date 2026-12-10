export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  onClick,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-gutter-sm rounded-md font-body text-label-lg transition-colors duration-state-change';

  const variants = {
    primary:
      'px-gutter-lg py-3 bg-light-primary text-light-on-primary hover:bg-light-primary-container',
    secondary:
      'px-gutter-lg py-3 bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-variant',
    accent:
      'px-gutter-lg py-3 bg-leaf-accent text-light-on-surface hover:bg-light-secondary-container',
    disabled:
      'px-3 py-2 bg-light-surface-container-highest text-light-on-surface-variant cursor-not-allowed',
  };

  const resolvedVariant = disabled ? 'disabled' : variant;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[resolvedVariant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
