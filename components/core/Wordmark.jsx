import React from 'react';

/**
 * The Hits & Munchies wordmark, rendered in type (no logo vector exists).
 * Mint "HITS & MUNCHIES" + optional pink "THE ST PETE ORIGINAL" strapline.
 */
export function Wordmark({ size = 'md', strapline = true, glow = true, style, ...rest }) {
  const scale = { sm: 22, md: 40, lg: 72 }[size] || 40;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 0.95, ...style }} {...rest}>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: scale, color: 'var(--neon-mint)',
        textShadow: glow ? 'var(--glow-mint)' : 'none', letterSpacing: '0.01em', textTransform: 'uppercase',
      }}>
        Hits<span style={{ color: 'var(--neon-pink)', textShadow: glow ? 'var(--glow-pink)' : 'none' }}> &amp; </span>Munchies
      </span>
      {strapline && (
        <span style={{
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: Math.max(9, scale * 0.19),
          letterSpacing: 'var(--tracking-mega)', color: 'var(--neon-pink)',
          textShadow: glow ? 'var(--glow-pink)' : 'none', marginTop: scale * 0.16, textTransform: 'uppercase',
        }}>
          The St Pete Original
        </span>
      )}
    </span>
  );
}
