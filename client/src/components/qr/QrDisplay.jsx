import { useMemo } from 'react';

/**
 * Renders a member's check-in QR code as inline SVG.
 *
 * This is a deterministic *visual* QR-style matrix derived from `value` — it
 * looks like a real code and is unique per member, which is all the design
 * needs. Swap this for a real encoder (e.g. `qrcode`) when the backend issues
 * scannable tokens.
 */

// Small deterministic hash → 0..1 pseudo-random, seeded by the string + index.
function seeded(value, index) {
  let hash = 2166136261;
  const key = `${value}:${index}`;
  for (let i = 0; i < key.length; i += 1) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return ((hash >>> 0) % 1000) / 1000;
}

function QrDisplay({ value = 'IRON-FITNESS', size = 232, className = '' }) {
  const grid = 21; // classic QR module count
  const quiet = 2; // quiet-zone modules
  const total = grid + quiet * 2;
  const cell = size / total;

  const modules = useMemo(() => {
    const cells = [];
    for (let row = 0; row < grid; row += 1) {
      for (let col = 0; col < grid; col += 1) {
        const inFinder =
          (row < 7 && col < 7) ||
          (row < 7 && col >= grid - 7) ||
          (row >= grid - 7 && col < 7);
        if (inFinder) continue;
        if (seeded(value, row * grid + col) > 0.52) {
          cells.push({ row, col });
        }
      }
    }
    return cells;
  }, [value]);

  // One 7×7 finder eye (outer square, gap, inner square). A plain helper —
  // not a nested component — so it re-uses the outer `cell` / `quiet`.
  const finderEye = (row, col) => (
    <g key={`finder-${row}-${col}`}>
      <rect
        x={(quiet + col) * cell}
        y={(quiet + row) * cell}
        width={cell * 7}
        height={cell * 7}
        rx={cell}
        fill="#0a0a0a"
      />
      <rect
        x={(quiet + col + 1) * cell}
        y={(quiet + row + 1) * cell}
        width={cell * 5}
        height={cell * 5}
        rx={cell * 0.6}
        fill="#fff"
      />
      <rect
        x={(quiet + col + 2) * cell}
        y={(quiet + row + 2) * cell}
        width={cell * 3}
        height={cell * 3}
        rx={cell * 0.4}
        fill="#0a0a0a"
      />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label={`Check-in QR code for ${value}`}
    >
      <rect x="0" y="0" width={size} height={size} rx={cell * 2} fill="#fff" />

      {modules.map(({ row, col }) => (
        <rect
          key={`${row}-${col}`}
          x={(quiet + col) * cell}
          y={(quiet + row) * cell}
          width={cell}
          height={cell}
          rx={cell * 0.25}
          fill="#0a0a0a"
        />
      ))}

      {finderEye(0, 0)}
      {finderEye(0, grid - 7)}
      {finderEye(grid - 7, 0)}
    </svg>
  );
}

export default QrDisplay;
