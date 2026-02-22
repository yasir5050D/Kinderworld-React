import { useAdminUiStore } from '../../store/adminUiStore';

const variantClasses = {
  primary:
    'border border-emerald-500 bg-emerald-500 text-white hover:bg-emerald-600 hover:border-emerald-600 disabled:bg-emerald-300 disabled:border-emerald-300',
  danger:
    'border border-rose-500 bg-rose-500 text-white hover:bg-rose-600 hover:border-rose-600 disabled:bg-rose-300 disabled:border-rose-300',
};

const sizeClasses = {
  sm: 'h-8 w-8 text-sm',
  md: 'h-9 w-9 text-base',
  lg: 'h-10 w-10 text-base',
};

export default function TooltipIconButton({
  label,
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
  tooltipPosition = 'top',
  ...buttonProps
}) {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const neutralClasses = isDarkMode
    ? 'border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:text-slate-500'
    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:text-slate-400';
  const tooltipPositionClass =
    tooltipPosition === 'right'
      ? 'left-[calc(100%+8px)] top-1/2 -translate-y-1/2'
      : tooltipPosition === 'bottom'
        ? 'left-1/2 top-[calc(100%+8px)] -translate-x-1/2'
      : 'left-1/2 top-[-42px] -translate-x-1/2';

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={`group relative inline-flex items-center justify-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-60 ${sizeClasses[size]} ${variant === 'neutral' ? neutralClasses : variantClasses[variant]} ${className}`}
      {...buttonProps}
    >
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition group-hover:opacity-100 group-focus-visible:opacity-100 ${tooltipPositionClass}`}
      >
        {label}
      </span>
    </button>
  );
}
