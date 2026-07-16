import React from 'react';

/**
 * Glowing neon rule / section divider. Horizontal by default.
 */
export function Divider({ accent = 'purple', vertical = false, style, ...rest }) {
  const c = { pink: 'var(--neon-pink)', cyan: 'var(--neon-cyan)', mint: 'var(--neon-mint)', lime: 'var(--neon-lime)', yellow: 'var(--neon-yellow)', purple: 'var(--neon-purple)' }[accent] || 'var(--neon-purple)';
  return (
    <div
      role="separator"
      style={vertical ? {
        width: 2, alignSelf: 'stretch', background: c, boxShadow: `0 0 8px ${c}`, ...style,
      } : {
        height: 2, width: '100%', border: 0,
        background: `linear-gradient(90deg, transparent, ${c} 20%, ${c} 80%, transparent)`,
        boxShadow: `0 0 8px color-mix(in oklab, ${c} 60%, transparent)`, ...style,
      }}
      {...rest}
    />
  );
}
