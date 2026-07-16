import React from 'react';

const SMOKE = [['S','red',-4],['M','orange',3],['O','yellow',-3],['K','red',4],['E','orange',-2]];
const SHOP  = [['S','lime',3],['H','orange',-3],['O','lime',4],['P','red',-2]];
const MUNCHIE = [['M','yellow',-3],['U','orange',3],['N','yellow',-4],['C','red',2],['H','yellow',-2],['I','orange',3],['E','red',-3]];
const MART = [['M','lime',3],['A','orange',-3],['R','lime',4],['T','red',-2]];

function tube(color, u) {
  return { color: `var(--neon-${color})`, textShadow: `0 0 ${3*u}px #fff8, 0 0 ${12*u}px var(--neon-${color})` };
}

/**
 * Full Hits & Munchies storefront-sign logo lockup, digitized. Scales to `width`
 * (design width 2000×440). Everything sizes off one derived unit.
 */
export function Logo({ width = 1000, style, ...rest }) {
  const u = width / 2000;
  const side = (rows, rot) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 * u, fontFamily: 'var(--font-display)', transform: `rotate(${rot}deg)`, zIndex: 1 }}>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: 'flex' }}>
          {row.map(([ch, c, dy], i) => (
            <span key={i} style={{ fontSize: 66 * u, lineHeight: 0.86, padding: `0 ${1 * u}px`, transform: `translateY(${dy * u}px)`, ...tube(c, u) }}>{ch}</span>
          ))}
        </div>
      ))}
    </div>
  );
  const seg = (grad) => <span style={{ height: 3 * u, flex: 1, maxWidth: 120 * u, borderRadius: 3 * u, background: `var(--neon-${grad})`, boxShadow: `0 0 ${7 * u}px var(--neon-${grad})` }} />;
  const rule = (text, grad, edge) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 * u, width: '100%', justifyContent: 'center' }}>
      {seg(grad)}
      <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, letterSpacing: '0.22em', fontSize: 40 * u, whiteSpace: 'nowrap', color: 'var(--neon-pink)', textShadow: `0 0 ${6 * u}px color-mix(in oklab, var(--neon-pink) 70%, transparent)`, paddingLeft: '0.22em' }}>{text}</span>
      {seg(grad)}
    </div>
  );
  const mint = { fontSize: 138 * u, color: 'var(--neon-mint)', textShadow: `0 0 ${3*u}px #fff8, 0 0 ${14*u}px color-mix(in oklab, var(--neon-mint) 75%, transparent), 0 0 ${30*u}px color-mix(in oklab, var(--neon-mint) 45%, transparent)` };

  return (
    <div style={{ position: 'relative', width, height: 440 * u, background: '#0b0b0d', borderRadius: 12 * u, display: 'grid', gridTemplateColumns: '23% 1fr 23%', alignItems: 'center', overflow: 'hidden', ...style }} {...rest}>
      <div aria-hidden style={{ position: 'absolute', left: 26 * u, right: 26 * u, top: 20 * u, height: 3 * u, borderRadius: 3 * u, background: 'var(--neon-mint)', boxShadow: `0 0 ${8*u}px var(--neon-mint), 0 0 ${18*u}px color-mix(in oklab, var(--neon-mint) 60%, transparent)` }} />
      <div aria-hidden style={{ position: 'absolute', left: 26 * u, right: 26 * u, bottom: 20 * u, height: 3 * u, borderRadius: 3 * u, background: 'var(--neon-purple)', boxShadow: `0 0 ${8*u}px var(--neon-purple), 0 0 ${18*u}px color-mix(in oklab, var(--neon-purple) 60%, transparent)` }} />
      {side([SMOKE, SHOP], -1)}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 * u, padding: `0 ${10 * u}px`, zIndex: 1 }}>
        {rule('CONVENIENCE STORE', 'mint')}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Anton', var(--font-display)", lineHeight: 0.8, letterSpacing: '-0.01em' }}>
          <span style={mint}>HITS</span>
          <span style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: 'italic', fontWeight: 700, fontSize: 92 * u, color: 'var(--neon-purple)', textShadow: `0 0 ${8*u}px color-mix(in oklab, var(--neon-purple) 80%, transparent)`, margin: `0 ${-4 * u}px`, transform: `translateY(${4 * u}px)` }}>&amp;</span>
          <span style={mint}>MUNCHIES</span>
        </div>
        {rule('THE ST PETE ORIGINAL', 'purple')}
      </div>
      {side([MUNCHIE, MART], 1)}
    </div>
  );
}
