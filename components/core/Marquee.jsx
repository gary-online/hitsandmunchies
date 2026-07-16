import React from 'react';

/**
 * Scrolling neon marquee ticker — the bottom-of-store deal crawl.
 * Duplicates children so the loop is seamless.
 */
export function Marquee({ children, speed = 30, accent = 'yellow', separator = '★', style, ...rest }) {
  const c = { yellow: 'var(--neon-yellow)', pink: 'var(--neon-pink)', cyan: 'var(--neon-cyan)', lime: 'var(--neon-lime)', mint: 'var(--neon-mint)' }[accent] || 'var(--neon-yellow)';
  const items = React.Children.toArray(children);
  const strip = (key) => (
    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', paddingRight: 'var(--space-8)', flexShrink: 0 }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <span style={{ display: 'inline-flex', alignItems: 'center' }}>{it}</span>
          <span aria-hidden style={{ color: c, textShadow: `0 0 8px ${c}` }}>{separator}</span>
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <div
      style={{
        overflow: 'hidden', width: '100%', background: 'var(--bg-sunk)',
        borderTop: `var(--border-med) solid ${c}`, borderBottom: `var(--border-med) solid ${c}`,
        padding: '10px 0', font: 'var(--weight-normal) var(--text-sm)/1 var(--font-display)',
        letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: c,
        textShadow: `0 0 6px color-mix(in oklab, ${c} 60%, transparent)`,
        boxShadow: `inset 0 0 24px color-mix(in oklab, ${c} 20%, transparent)`, ...style,
      }}
      {...rest}
    >
      <div style={{ display: 'flex', width: 'max-content', animation: `hm-marquee ${speed}s linear infinite` }}>
        {strip('a')}{strip('b')}
      </div>
    </div>
  );
}
