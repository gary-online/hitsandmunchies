/* global React */
(function(){
const { NeonSign, Badge, Card, PriceTag, Button } = window.HitsMunchiesDesignSystem_ec6f4b;
const { Icon, LocationFooter } = window;

const DEALS = [
  { name: 'Energy Seltzer', tag: 'Cold Beer', price: 2.99, unit: '12oz', accent: 'cyan', hot: true },
  { name: '25oz Tallboy', tag: 'Cold Beer', price: 4.99, unit: '25oz', accent: 'cyan' },
  { name: 'Trolli Sour Squad', tag: 'Candy', price: 3.49, unit: 'bag', accent: 'yellow' },
  { name: 'Chamoy Rings', tag: 'Candy', price: 4.29, unit: 'bag', accent: 'pink', hot: true },
  { name: 'Monster 4-pack', tag: 'Energy', price: 7.99, unit: '4×16oz', accent: 'lime' },
  { name: 'AriZona Tea', tag: 'Soda', price: 0.99, unit: '23oz', accent: 'mint' },
  { name: 'Smartwater', tag: 'Water', price: 1.49, unit: '1L', accent: 'cyan' },
  { name: 'Pepsi Cola', tag: 'Soda', price: 1.99, unit: '20oz', accent: 'pink' },
];

function DealsScreen({ go }) {
  const [filter, setFilter] = React.useState('All');
  const cats = ['All', 'Cold Beer', 'Candy', 'Energy', 'Soda', 'Water'];
  const shown = filter === 'All' ? DEALS : DEALS.filter((d) => d.tag === filter);
  return (
    <div>
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '48px 28px 8px', textAlign: 'center' }}>
        <NeonSign color="yellow" font="display" size="clamp(2.2rem,6vw,3.6rem)" flicker as="h1">Lowest prices in St Pete</NeonSign>
        <p style={{ color: 'var(--text-body)', margin: '12px auto 0', maxWidth: 520, fontSize: 'var(--text-lg)' }}>No gimmicks. Just cheap snacks, cold beer, and everything you came in for.</p>
      </section>

      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '28px' }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 28 }}>
          {cats.map((c) => (
            <button key={c} onClick={() => setFilter(c)} style={{
              cursor: 'pointer', padding: '8px 18px', borderRadius: 'var(--radius-pill)', textTransform: 'uppercase',
              font: 'var(--weight-normal) var(--text-2xs)/1 var(--font-display)', letterSpacing: 'var(--tracking-wide)',
              border: '2px solid ' + (filter === c ? 'var(--neon-mint)' : 'var(--ink-600)'),
              background: filter === c ? 'color-mix(in oklab, var(--neon-mint) 18%, transparent)' : 'transparent',
              color: filter === c ? 'var(--neon-mint)' : 'var(--text-muted)',
              boxShadow: filter === c ? '0 0 10px color-mix(in oklab, var(--neon-mint) 50%, transparent)' : 'none',
            }}>{c}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px,1fr))', gap: 18 }}>
          {shown.map((d) => (
            <Card key={d.name} accent={d.accent} interactive>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <Badge accent={d.accent} variant="outline">{d.tag}</Badge>
                {d.hot && <Badge accent="red"><Icon name="flame" size={13} /> Hot</Badge>}
              </div>
              <h3 style={{ margin: '0 0 14px', font: 'var(--weight-normal) var(--text-lg)/1.1 var(--font-display)', textTransform: 'uppercase', color: 'var(--text-strong)' }}>{d.name}</h3>
              <PriceTag price={d.price} unit={d.unit} accent={d.accent === 'cyan' || d.accent === 'mint' ? 'cyan' : d.accent === 'pink' ? 'pink' : 'yellow'} size="md" />
            </Card>
          ))}
        </div>
      </section>
      <LocationFooter />
    </div>
  );
}

Object.assign(window, { DealsScreen });
})();
