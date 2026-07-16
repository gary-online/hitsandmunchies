/* global React, lucide */
(function(){
const { useEffect, useRef } = React;

// Lucide icon rendered as a lit neon glyph.
function Icon({ name, size = 20, color = 'currentColor', glow = false, style }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = '';
      const i = document.createElement('i');
      i.setAttribute('data-lucide', name);
      ref.current.appendChild(i);
      window.lucide.createIcons({ attrs: { width: size, height: size } });
    }
  }, [name, size]);
  return <span ref={ref} style={{ display: 'inline-flex', color, filter: glow ? `drop-shadow(0 0 6px ${color})` : 'none', ...style }} />;
}

const { Wordmark, Button, Badge } = window.HitsMunchiesDesignSystem_ec6f4b;

function TopBar({ route, go }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'deals', label: 'Deals' },
    { id: 'menu', label: 'Munchie Menu' },
  ];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 28px', background: 'color-mix(in oklab, var(--ink-900) 88%, transparent)',
      backdropFilter: 'blur(10px)', borderBottom: '2px solid var(--neon-purple)',
      boxShadow: '0 0 16px color-mix(in oklab, var(--neon-purple) 40%, transparent)',
    }}>
      <button onClick={() => go('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <Wordmark size="sm" strapline={false} />
      </button>
      <nav style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        {links.map((l) => (
          <button key={l.id} onClick={() => go(l.id)} style={{
            background: 'none', border: 'none', cursor: 'pointer', textTransform: 'uppercase',
            font: 'var(--weight-medium) var(--text-sm)/1 var(--font-body)', letterSpacing: 'var(--tracking-wide)',
            color: route === l.id ? 'var(--neon-mint)' : 'var(--text-body)',
            textShadow: route === l.id ? 'var(--glow-mint)' : 'none', paddingBottom: 4,
            borderBottom: route === l.id ? '2px solid var(--neon-mint)' : '2px solid transparent',
          }}>{l.label}</button>
        ))}
        <Button variant="tube" accent="cyan" size="sm" onClick={() => go('deals')}>
          <Icon name="map-pin" size={15} /> Visit us
        </Button>
      </nav>
    </header>
  );
}

Object.assign(window, { Icon, TopBar });
})();
