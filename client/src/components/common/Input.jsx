import { useId, useState } from 'react';

import Icon from './Icon.jsx';

/**
 * Shared form input with label, optional leading icon, error state and a
 * built-in show/hide toggle for password fields.
 */
function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon,
  error,
  hint,
  required = false,
  disabled = false,
  autoComplete,
  textarea = false,
  rows = 4,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const id = name ?? generatedId;

  const [revealed, setRevealed] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && revealed ? 'text' : type;

  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint && !error ? `${id}-hint` : undefined;

  const fieldClasses = [
    'w-full rounded-xl border bg-white/5 text-white placeholder-slate-500 outline-none transition-all duration-300 backdrop-blur-sm',
    icon ? 'pl-11' : 'pl-4',
    isPassword ? 'pr-11' : 'pr-4',
    textarea ? 'py-3' : 'py-3',
    error
      ? 'border-red-500/60 focus:border-red-500'
      : 'border-white/10 focus:border-[#E02D00] hover:border-white/20',
    disabled ? 'cursor-not-allowed opacity-60' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400"
        >
          {label}
          {required && <span className="ml-1 text-[#E02D00]">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <Icon
            name={icon}
            className={`pointer-events-none absolute left-4 h-4 w-4 ${
              textarea ? 'top-4' : 'top-1/2 -translate-y-1/2'
            } ${error ? 'text-red-400' : 'text-slate-500'}`}
          />
        )}

        {textarea ? (
          <textarea
            id={id}
            name={name}
            rows={rows}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId ?? hintId}
            className={`${fieldClasses} resize-none text-sm`}
            {...rest}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={resolvedType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            autoComplete={autoComplete}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId ?? hintId}
            className={`${fieldClasses} text-sm`}
            {...rest}
          />
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((current) => !current)}
            aria-label={revealed ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/5 hover:text-[#E02D00]"
          >
            <Icon name={revealed ? 'close' : 'eye'} className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
          <Icon name="alert" className="h-3.5 w-3.5" />
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={hintId} className="mt-2 text-xs text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}

export default Input;
