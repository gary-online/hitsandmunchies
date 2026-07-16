import React from 'react';

const COLORS = {
  pink: 'var(--neon-pink)', cyan: 'var(--neon-cyan)', mint: 'var(--neon-mint)',
  lime: 'var(--neon-lime)', yellow: 'var(--neon-yellow)', purple: 'var(--neon-purple)',
  red: 'var(--neon-red)', orange: 'var(--neon-orange)',
};
const GLOWS = {
  pink: 'var(--glow-pink)', cyan: 'var(--glow-cyan)', mint: 'var(--glow-mint)',
  lime: 'var(--glow-lime)', yellow: 'var(--glow-yellow)', purple: 'var(--glow-purple)',
  red: 'var(--glow-red)', orange: 'var(--glow-pink)',
};

/**
 * Glowing neon-tube text — the store's signature sign. Renders text in the
 * neon (Monoton) or display (Bungee) font with a layered glow. Optional flicker.
 */
export function NeonSign({
  children, color = 'pink', font = 'neon', size = '2.5rem',
  flicker = false, as: Tag = 'span', style, ...rest
}) {
  const c = COLORS[color] || COLORS.pink;
  return (
    <Tag
      style={{
        fontFamily: font === 'neon' ? 'var(--font-neon)' : 'var(--font-display)',
        fontSize: size, lineHeight: 1.05, color: c, textShadow: GLOWS[color] || GLOWS.pink,
        letterSpacing: font === 'neon' ? '0.02em' : 'var(--tracking-wide)',
        textTransform: font === 'neon' ? 'none' : 'uppercase', display: 'inline-block',
        animation: flicker ? 'hm-flicker 4s infinite steps(1)' : 'none', ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
