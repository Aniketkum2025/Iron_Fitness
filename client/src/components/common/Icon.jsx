/**
 * Shared SVG icon system for Iron Fitness.
 *
 * Every icon on the site is drawn as inline SVG (no PNG / JPEG / icon-font) so
 * graphics stay crisp at any screen density and inherit `currentColor`.
 * The path geometry lives in src/data/icons.js.
 *
 * Usage:  <Icon name="dumbbell" className="h-5 w-5 text-[#E02D00]" />
 */

import { iconPaths } from '../../data/icons.js';

function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.6 }) {
  const value = iconPaths[name];
  if (!value) return null;

  const paths = Array.isArray(value) ? value : [value];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export default Icon;
