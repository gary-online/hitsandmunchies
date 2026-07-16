import React, { useState } from 'react';

const ACCENTS = {
  pink:   { c: 'var(--neon-pink)',   glow: 'var(--glow-pink)',   box: 'var(--box-glow-pink)' },
  cyan:   { c: 'var(--neon-cyan)',   glow: 'var(--glow-cyan)',   box: 'var(--box-glow-cyan)' },
  mint:   { c: 'var(--neon-mint)',   glow: 'var(--glow-mint)',   box: 'var(--box-glow-mint)' },
  yellow: { c: 'var(--neon-yellow)', glow: 'var(--glow-yellow)', box: 'var(--box-glow-yellow)' },
};
const SIZES = {
  sm: { pad: '8px 16px',  fs: 'var(--text-xs)' },
  md: { pad: '13px 26px', fs: 'var(--text-sm)' },
  lg: { pad: '18px 38px', fs: 'var(--text-lg)' },
};

/**
 * Hits & Munchies neon action button. Chunky arcade signage type,
 * glowing tube border; glow intensifies on hover, shrinks on press.
 */
export function Button({
  children,
  variant = 'primary',   // 'primary' | 'secondary' | 'ghost' | 'tube'
  accent = 'pink',       // 'pink' | 'cyan' | 'mint' | 'yellow'
  size = 'md',
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const a = ACCENTS[accent] || ACCENTS.pink;
  const s = SIZES[size] || SIZES.md;

  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    font: `var(--weight-normal) ${s.fs}/1 var(--font-display)`,
    letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase',
    padding: s.pad, borderRadius: 'var(--radius-md)', cursor: disabled ? 'not-allowed' : 'pointer',
    border: `var(--border-tube) solid ${a.c}`, background: 'transparent', color: a.c,
    transition: 'transform var(--dur-fast) var(--ease-arcade), box-shadow var(--dur-med) var(--ease-out), background var(--dur-med), color var(--dur-med)',
    transform: down ? 'scale(0.96)' : 'scale(1)', WebkitTapHighlightColor: 'transparent',
    opacity: disabled ? 0.4 : 1, filter: disabled ? 'grayscale(0.5)' : 'none',
  };

  const variants = {
    primary: {
      background: a.c, color: 'var(--ink-900)', fontWeight: 700,
      boxShadow: hover && !disabled ? a.box : `0 0 6px ${a.c}`,
    },
    secondary: {
      color: a.c, background: 'color-mix(in oklab, ' + a.c + ' 14%, transparent)',
      boxShadow: hover && !disabled ? a.box : 'none',
    },
    ghost: {
      border: 'var(--border-med) solid transparent', color: a.c, background: 'transparent',
      textShadow: hover && !disabled ? a.glow : 'none',
    },
    tube: {
      color: a.c, background: 'var(--ink-900)', textShadow: a.glow,
      boxShadow: hover && !disabled ? a.box : `0 0 5px ${a.c}`,
    },
  };

  return (
    <button
      type="button" disabled={disabled} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setDown(false); }}
      onMouseDown={() => setDown(true)} onMouseUp={() => setDown(false)}
      style={{ ...base, ...variants[variant], ...style }} {...rest}
    >
      {children}
    </button>
  );
}
