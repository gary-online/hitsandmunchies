import React from 'react';

const A = {
  pink: 'var(--neon-pink)', cyan: 'var(--neon-cyan)', mint: 'var(--neon-mint)',
  lime: 'var(--neon-lime)', yellow: 'var(--neon-yellow)', purple: 'var(--neon-purple)', red: 'var(--neon-red)',
};

/**
 * Small neon status/category chip — pill by default. Solid or outline (tube).
 */
export function Badge({ children, accent = 'pink', variant = 'solid', style, ...rest }) {
  const c = A[accent] || A.pink;
  const solid = variant === 'solid';
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        font: 'var(--weight-normal) var(--text-2xs)/1 var(--font-display)',
        letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase',
        padding: '6px 12px', borderRadius: 'var(--radius-pill)',
        border: `var(--border-med) solid ${c}`,
        background: solid ? c : 'transparent',
        color: solid ? 'var(--ink-900)' : c,
        textShadow: solid ? 'none' : `0 0 8px color-mix(in oklab, ${c} 70%, transparent)`,
        boxShadow: `0 0 8px color-mix(in oklab, ${c} 45%, transparent)`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
