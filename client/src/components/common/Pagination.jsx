import Icon from './Icon.jsx';

/**
 * Page-number controls for tables and listings.
 * Renders nothing when there's only one page.
 */
function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // Compact page window around the current page.
  const pages = [];
  for (let i = 1; i <= totalPages; i += 1) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '…') {
      pages.push('…');
    }
  }

  const go = (next) => onChange(Math.min(Math.max(next, 1), totalPages));

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        type="button"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-[#E02D00] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
      </button>

      {pages.map((item, index) =>
        item === '…' ? (
          <span key={`gap-${index}`} className="px-1 text-slate-500">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => go(item)}
            aria-current={item === page ? 'page' : undefined}
            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
              item === page
                ? 'bg-[#E02D00] text-white'
                : 'border border-white/10 text-slate-300 hover:border-[#E02D00] hover:text-white'
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-[#E02D00] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Icon name="arrowRight" className="h-4 w-4" />
      </button>
    </nav>
  );
}

export default Pagination;
