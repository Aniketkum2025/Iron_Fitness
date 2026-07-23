import Icon from './Icon.jsx';

/**
 * Inline status message for forms and API responses.
 * `tone` covers the four states the dashboards need: error, success, info, warning.
 */
const TONES = {
  error: {
    icon: 'alert',
    classes: 'border-red-500/40 bg-red-500/10 text-red-400',
  },
  success: {
    icon: 'checkCircle',
    classes: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  },
  info: {
    icon: 'info',
    classes: 'border-[#E02D00]/40 bg-[#E02D00]/10 text-[#E02D00]',
  },
  warning: {
    icon: 'alert',
    classes: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  },
};

function ErrorMessage({ children, message, tone = 'error', onDismiss, className = '' }) {
  const content = children ?? message;
  if (!content) return null;

  const { icon, classes } = TONES[tone] ?? TONES.error;

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${classes} ${className}`}
    >
      <Icon name={icon} className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="flex-1 leading-6">{content}</p>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="shrink-0 rounded-md p-1 transition hover:bg-white/10"
        >
          <Icon name="close" className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
