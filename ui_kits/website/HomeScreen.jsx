/* global React */
(function(){
const { NeonSign, Button, Badge, Card, PriceTag, Divider, Marquee, Logo } = window.HitsMunchiesDesignSystem_ec6f4b;
const { Icon } = window;

const CATEGORIES = [
  { icon: 'cigarette', label: 'Smoke Shop', accent: 'pink', copy: 'Glass, papers, wraps, vapes & more.' },
  { icon: 'candy', label: 'Candy Wall', accent: 'yellow', copy: 'Trolli, Airheads, Chamoy — the good stuff.' },
  { icon: 'beer', label: 'Cold Beer', accent: 'cyan', copy: 'Ice-cold singles, packs & seltzers.' },
  { icon: 'zap', label: 'Energy & Soda', accent: 'lime', copy: 'Monster, AriZona, Pepsi, waters.' },
];

function HomeScreen({ go }) {
  return (
    <div>
      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '70px 28px 60px', textAlign: 'center' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(color-mix(in oklab, var(--ink-900) 78%, transparent), var(--ink-900)), url(../../assets/interior-munchie-mart.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.5 }} />
        <div style={{ position: 'relative', maxWidth: 1040, margin: '0 auto' }}>
          <Badge accent="pink">The St Pete Original</Badge>
          <div style={{ margin: '26px auto 12px', display: 'flex', justifyContent: 'center' }}>
            <Logo width={980} style={{ maxWidth: '100%', boxShadow: 'var(--box-glow-mint)' }} />
          </div>
          <p style={{ margin: '0 auto 28px', maxWidth: 560, color: 'var(--text-body)', fontSize: 'var(--text-lg)', lineHeight: 1.5 }}>
            Smoke shop up front, Munchie Mart in the back. <strong style={{ color: 'var(--neon-yellow)' }}>Lowest prices in town</strong> — snacks, cold beer, candy &amp; everything you forgot.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary" accent="pink" size="lg" onClick={() => go('deals')}>See the deals</Button>
            <Button variant="tube" accent="cyan" size="lg" onClick={() => go('menu')}>Munchie menu →</Button>
          </div>
        </div>
      </section>

      <Marquee accent="yellow" speed={26}>
        <span>Lowest prices in St Pete</span><span>Cold beer $2.99</span><span>Open till 2am</span><span>2428 Central Ave</span><span>Everyone is welcome</span>
      </Marquee>

      {/* Categories */}
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '56px 28px 20px' }}>
        <NeonSign color="cyan" font="display" size="1.9rem" as="h2">What we stock</NeonSign>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 26px', fontSize: 'var(--text-md)' }}>Two stores in one. Come in — turn left for hits, right for munchies.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
          {CATEGORIES.map((c) => (
            <Card key={c.label} accent={c.accent} texture="scanlines" interactive>
              <Icon name={c.icon} size={30} color={`var(--neon-${c.accent})`} glow />
              <h3 style={{ margin: '14px 0 6px', font: 'var(--weight-normal) var(--text-lg)/1 var(--font-display)', textTransform: 'uppercase', color: `var(--neon-${c.accent})` }}>{c.label}</h3>
              <p style={{ margin: 0, color: 'var(--text-body)', fontSize: 'var(--text-sm)' }}>{c.copy}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Deal strip */}
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '40px 28px 20px' }}>
        <Card accent="yellow" texture="carpet" padded={false}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24, padding: '30px 32px' }}>
            <div>
              <NeonSign color="yellow" font="display" size="1.7rem">Today's steal</NeonSign>
              <p style={{ margin: '6px 0 0', color: 'var(--text-body)', maxWidth: 340 }}>Ice-cold energy seltzers. Grab one for the road.</p>
            </div>
            <PriceTag label="12oz can" price={2.99} unit="or 4.99 / 25oz" accent="yellow" size="lg" />
            <Button variant="primary" accent="yellow" size="lg" onClick={() => go('deals')}>All deals</Button>
          </div>
        </Card>
      </section>

      <LocationFooter />
    </div>
  );
}

function LocationFooter() {
  return (
    <footer style={{ marginTop: 40, borderTop: '2px solid var(--neon-purple)', boxShadow: '0 0 18px color-mix(in oklab, var(--neon-purple) 35%, transparent)' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '44px 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: 28 }}>
        <div>
          <NeonSign color="mint" font="display" size="1.4rem">Come in</NeonSign>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14, color: 'var(--text-body)', fontSize: 'var(--text-sm)' }}>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Icon name="map-pin" size={16} color="var(--neon-cyan)" /> 2428 Central Ave, St. Petersburg FL</span>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Icon name="clock" size={16} color="var(--neon-cyan)" /> Open daily · 10am – 2am</span>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Icon name="phone" size={16} color="var(--neon-cyan)" /> (727) 555-0142</span>
          </div>
        </div>
        <div>
          <NeonSign color="pink" font="display" size="1.4rem">The vibe</NeonSign>
          <p style={{ marginTop: 14, color: 'var(--text-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.6, maxWidth: 320 }}>
            Blacklight ceilings, arcade-carpet floors, neon everything. Everyone is welcome here. Keep it tasty.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
          <Badge accent="lime">21+ for tobacco</Badge>
          <Badge accent="cyan" variant="outline">ATM inside</Badge>
          <Badge accent="pink" variant="outline">Cold beer</Badge>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { HomeScreen, LocationFooter });
})();
