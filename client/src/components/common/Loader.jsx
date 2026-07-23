/**
 * Loading spinner shown while an API call is in flight.
 * `fullScreen` centres it over the whole viewport; otherwise it sits inline.
 */
const SIZES = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-12 w-12 border-4',
};

function Loader({ size = 'md', label = 'Loading…', fullScreen = false, className = '' }) {
  const spinner = (
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <span
        className={`animate-spin rounded-full border-white/15 border-t-[#E02D00] ${
          SIZES[size] ?? SIZES.md
        }`}
      />
      {label && (
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          {label}
        </span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className={`flex min-h-screen items-center justify-center bg-black ${className}`}>
        {spinner}
      </div>
    );
  }

  return <div className={`flex items-center justify-center py-12 ${className}`}>{spinner}</div>;
}

export default Loader;
