import React from 'react';

/**
 * Loud price tag — fat Archivo numerals, the store's "lowest prices" hero.
 * Splits a price into dollars + cents; optional unit line ("12oz") and label.
 */
export function PriceTag({
  price, unit, label, accent = 'yellow', size = 'md', style, ...rest
}) {
  const c = { yellow: 'var(--neon-yellow)', lime: 'var(--neon-lime)', pink: 'var(--neon-pink)', cyan: 'var(--neon-cyan)' }[accent] || 'var(--neon-yellow)';
  const fs = { sm: 26, md: 44, lg: 72 }[size] || 44;
  const [dollars, cents] = String(price).replace(/^\$/, '').split('.');

  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, ...style }} {...rest}>
      {label && (
        <span style={{ font: `var(--weight-normal) ${Math.max(10, fs * 0.24)}px/1 var(--font-display)`, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-body)' }}>
          {label}
        </span>
      )}
      <span style={{ display: 'inline-flex', alignItems: 'flex-start', color: c, fontFamily: 'var(--font-price)', fontWeight: 900, lineHeight: 0.85, textShadow: `0 0 8px color-mix(in oklab, ${c} 60%, transparent)` }}>
        <span style={{ fontSize: fs * 0.5, marginTop: fs * 0.06 }}>$</span>
        <span style={{ fontSize: fs }}>{dollars}</span>
        {cents != null && <span style={{ fontSize: fs * 0.5, marginTop: fs * 0.06 }}>.{cents}</span>}
      </span>
      {unit && (
        <span style={{ font: `var(--weight-medium) ${Math.max(9, fs * 0.22)}px/1 var(--font-body)`, color: 'var(--text-muted)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase' }}>
          {unit}
        </span>
      )}
    </span>
  );
}
