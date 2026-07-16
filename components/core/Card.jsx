import React, { useState } from 'react';

const A = {
  pink: { c: 'var(--neon-pink)', box: 'var(--box-glow-pink)' },
  cyan: { c: 'var(--neon-cyan)', box: 'var(--box-glow-cyan)' },
  mint: { c: 'var(--neon-mint)', box: 'var(--box-glow-mint)' },
  yellow: { c: 'var(--neon-yellow)', box: 'var(--box-glow-yellow)' },
  purple: { c: 'var(--neon-purple)', box: '0 0 8px var(--neon-purple), 0 0 20px color-mix(in oklab, var(--neon-purple) 55%, transparent)' },
};

/**
 * Lit panel — dark surface with a glowing neon-tube border. The glow IS the
 * elevation. Optional carpet/scanline texture and hover buzz.
 */
export function Card({
  children, accent = 'pink', texture = 'none', interactive = false, padded = true, style, ...rest
}) {
  const [hover, setHover] = useState(false);
  const a = A[accent] || A.pink;
  const tex = {
    none: 'none',
    carpet: 'var(--pattern-carpet)',
    scanlines: 'var(--pattern-scanlines)',
  }[texture];

  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        background: 'var(--surface-card)', border: `var(--border-tube) solid ${a.c}`,
        boxShadow: (interactive && hover) ? a.box : `0 0 6px color-mix(in oklab, ${a.c} 55%, transparent), var(--shadow-md)`,
        padding: padded ? 'var(--space-6)' : 0,
        transition: 'box-shadow var(--dur-med) var(--ease-out), transform var(--dur-med) var(--ease-arcade)',
        transform: (interactive && hover) ? 'translateY(-3px)' : 'none',
        cursor: interactive ? 'pointer' : 'default', ...style,
      }}
      {...rest}
    >
      {tex !== 'none' && (
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: tex, backgroundSize: texture === 'carpet' ? 'var(--pattern-carpet-size)' : 'auto', opacity: texture === 'carpet' ? 0.14 : 0.5, pointerEvents: 'none' }} />
      )}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}
