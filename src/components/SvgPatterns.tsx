import React from 'react';

/**
 * Accessible SVG pattern definitions so visual models never rely on hue alone.
 * Every shaded area pairs distinct tint + geometric pattern + bold border/label.
 */
export const SvgPatterns: React.FC = () => (
  <defs>
    {/* Diagonal right hatch (Cobalt Blue) */}
    <pattern id="pat-diagonal-blue" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="10" height="10" fill="#e0f2fe" />
      <line x1="0" y1="0" x2="0" y2="10" stroke="#0369a1" strokeWidth="2.4" />
    </pattern>

    {/* Dot matrix (Emerald Green) */}
    <pattern id="pat-dots-emerald" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#d1fae5" />
      <circle cx="5" cy="5" r="2" fill="#047857" />
    </pattern>

    {/* Cross hatch (Amber / Warning) */}
    <pattern id="pat-cross-amber" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#fef3c7" />
      <path d="M 0 0 L 10 10 M 10 0 L 0 10" stroke="#b45309" strokeWidth="1.6" />
    </pattern>

    {/* Horizontal lines (Violet/Indigo contrast) */}
    <pattern id="pat-horiz-indigo" width="10" height="8" patternUnits="userSpaceOnUse">
      <rect width="10" height="8" fill="#e0e7ff" />
      <line x1="0" y1="4" x2="10" y2="4" stroke="#4338ca" strokeWidth="2" />
    </pattern>

    {/* Empty grid cell subtle texture */}
    <pattern id="pat-empty-slate" width="8" height="8" patternUnits="userSpaceOnUse">
      <rect width="8" height="8" fill="#ffffff" />
      <circle cx="4" cy="4" r="0.6" fill="#cbd5e1" />
    </pattern>

    {/* Red error diagonal */}
    <pattern id="pat-error-red" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <rect width="10" height="10" fill="#fee2e2" />
      <line x1="0" y1="0" x2="0" y2="10" stroke="#b91c1c" strokeWidth="2.2" />
    </pattern>
  </defs>
);
