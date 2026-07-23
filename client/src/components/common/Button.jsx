import { Link } from 'react-router-dom';

import Icon from './Icon.jsx';

/**
 * Shared button.
 *
 * Renders a <button>, or a react-router <Link> when `to` is passed.
 * Variants match the button styles already used across the site.
 */
const VARIANTS = {
  primary: 'bg-[#E02D00] text-white hover:bg-[#ff4d21]',
  outline: 'border border-[#E53900] text-white hover:bg-[#E53900]',
  ghost: 'border border-white/20 text-white hover:border-[#E02D00] hover:bg-[#E02D00]',
  danger: 'border border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  to,
  href,
  icon,
  iconPosition = 'right',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading;

  const classes = [
    'group inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold transition-all duration-300',
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    fullWidth ? 'w-full' : '',
    isDisabled ? 'cursor-not-allowed opacity-60' : 'hover:-translate-y-0.5',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {loading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
          aria-hidden="true"
        />
      )}

      {!loading && icon && iconPosition === 'left' && (
        <Icon
          name={icon}
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
        />
      )}

      {children}

      {!loading && icon && iconPosition === 'right' && (
        <Icon
          name={icon}
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  // Internal navigation
  if (to && !isDisabled) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  // External link
  if (href && !isDisabled) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
}

export default Button;
