/* global React */
(function(){
const { NeonSign, Badge, Card, Divider, Button } = window.HitsMunchiesDesignSystem_ec6f4b;
const { Icon, LocationFooter } = window;

const MENU = [
  { section: 'Candy Wall', accent: 'yellow', icon: 'candy', items: [
    ['Trolli Sour Brite Crawlers', '3.49'], ['Airheads Xtremes', '2.99'], ['Chamoy Rings — Watermelon', '4.29'],
    ['Sour Patch Kids Besties', '3.29'], ['Warheads Sour', '2.49'], ['Haribo Berries', '3.99'],
  ]},
  { section: 'Cold Beer & Seltzer', accent: 'cyan', icon: 'beer', items: [
    ['Energy Seltzer — single', '2.99'], ['25oz Tallboy', '4.99'], ['Hard Seltzer 6-pack', '11.99'],
    ['Local IPA — single', '3.49'], ['Domestic 12-pack', '14.99'],
  ]},
  { section: 'Energy & Soda', accent: 'lime', icon: 'zap', items: [
    ['Monster — 16oz', '2.49'], ['NOS High Performance', '2.79'], ['AriZona Tea — 23oz', '0.99'],
    ['Pepsi Cola — 20oz', '1.99'], ['Red Bull — 12oz', '3.29'],
  ]},
  { section: 'Water & Basics', accent: 'mint', icon: 'droplet', items: [
    ['Smartwater — 1L', '1.49'], ['Pure Life — 24pk', '5.99'], ['Evian — 500ml', '1.99'],
    ['Ice — 5lb bag', '2.99'],
  ]},
];

function MenuScreen({ go }) {
  return (
    <div>
      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 28px 8px', textAlign: 'center' }}>
        <Badge accent="mint">Munchie Mart</Badge>
        <div style={{ marginTop: 18 }}>
          <NeonSign color="pink" font="display" size="clamp(2.2rem,6vw,3.6rem)" as="h1">The Munchie Menu</NeonSign>
        </div>
        <p style={{ color: 'var(--text-body)', margin: '12px auto 0', maxWidth: 520, fontSize: 'var(--text-lg)' }}>Everything in the back cooler and candy wall. Prices this low should be illegal.</p>
      </section>

      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px,1fr))', gap: 22 }}>
        {MENU.map((sec) => (
          <Card key={sec.section} accent={sec.accent}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <Icon name={sec.icon} size={24} color={`var(--neon-${sec.accent})`} glow />
              <h2 style={{ margin: 0, font: 'var(--weight-normal) var(--text-xl)/1 var(--font-display)', textTransform: 'uppercase', color: `var(--neon-${sec.accent})`, textShadow: `0 0 8px color-mix(in oklab, var(--neon-${sec.accent}) 55%, transparent)` }}>{sec.section}</h2>
            </div>
            <Divider accent={sec.accent} />
            <ul style={{ listStyle: 'none', margin: '14px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {sec.items.map(([name, price]) => (
                <li key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span style={{ color: 'var(--text-body)', fontSize: 'var(--text-md)' }}>{name}</span>
                  <span aria-hidden style={{ flex: 1, borderBottom: '1px dotted var(--ink-500)', transform: 'translateY(-4px)' }} />
                  <span style={{ fontFamily: 'var(--font-price)', fontWeight: 800, color: `var(--neon-${sec.accent})`, fontSize: 'var(--text-lg)' }}>${price}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </section>

      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '10px 28px 40px', textAlign: 'center' }}>
        <Button variant="primary" accent="pink" size="lg" onClick={() => go('deals')}>See today's deals →</Button>
      </section>
      <LocationFooter />
    </div>
  );
}

Object.assign(window, { MenuScreen });
})();
