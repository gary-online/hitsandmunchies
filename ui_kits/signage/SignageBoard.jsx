/* global React */
(function(){
const NS = window.HitsMunchiesDesignSystem_ec6f4b;

const BOARDS = [
  { kicker: 'Ice cold', title: 'Energy Seltzer', accent: 'cyan', price: 2.99, unit: '12oz can', foot: 'or $4.99 / 25oz tallboy' },
  { kicker: 'Candy wall', title: 'Chamoy Rings', accent: 'pink', price: 4.29, unit: 'big bag', foot: 'watermelon · peach · mango' },
  { kicker: 'Grab & go', title: 'AriZona Tea', accent: 'yellow', price: 0.99, unit: '23oz can', foot: 'every flavor, every day' },
  { kicker: 'Stay up', title: 'Monster 4-Pack', accent: 'lime', price: 7.99, unit: '4 × 16oz', foot: 'the whole night, sorted' },
];

function SignageBoard() {
  const { NeonSign, Badge, PriceTag, Marquee, Wordmark, Divider } = NS;
  const [i, setI] = React.useState(0);
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % BOARDS.length), 4200);
    const c = setInterval(() => setNow(new Date()), 1000 * 20);
    return () => { clearInterval(t); clearInterval(c); };
  }, []);
  const b = BOARDS[i];
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <div style={{
      width: 1280, height: 720, position: 'relative', overflow: 'hidden',
      background: 'var(--ink-900)', display: 'flex', flexDirection: 'column',
      border: '3px solid var(--neon-purple)', boxShadow: 'var(--box-glow-pink)', fontFamily: 'var(--font-body)',
    }}>
      {/* carpet + scanline backdrop */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'var(--pattern-carpet)', backgroundSize: '150px 150px', opacity: 0.16 }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'var(--pattern-scanlines)', opacity: 0.5, pointerEvents: 'none' }} />

      {/* header */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 40px 0' }}>
        <Wordmark size="sm" strapline={false} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <NeonSign color="lime" font="display" size="1.5rem" flicker>Open</NeonSign>
          <span style={{ fontFamily: 'var(--font-price)', fontWeight: 800, color: 'var(--neon-cyan)', fontSize: 28, textShadow: 'var(--glow-cyan)' }}>{time}</span>
        </div>
      </div>

      {/* rotating deal */}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 40px' }}>
        <Badge accent={b.accent}>{b.kicker}</Badge>
        <div style={{ margin: '20px 0 4px' }}>
          <NeonSign color={b.accent} font="display" size="4.4rem">{b.title}</NeonSign>
        </div>
        <div style={{ transform: 'scale(1.7)', margin: '46px 0 40px' }}>
          <PriceTag price={b.price} unit={b.unit} accent={b.accent === 'cyan' ? 'cyan' : b.accent === 'pink' ? 'pink' : b.accent === 'lime' ? 'lime' : 'yellow'} size="lg" />
        </div>
        <p style={{ margin: 0, color: 'var(--text-body)', fontSize: 'var(--text-lg)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', fontFamily: 'var(--font-display)' }}>{b.foot}</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 30 }}>
          {BOARDS.map((_, idx) => (
            <span key={idx} style={{ width: 12, height: 12, borderRadius: '50%', background: idx === i ? `var(--neon-${b.accent})` : 'var(--ink-600)', boxShadow: idx === i ? `0 0 8px var(--neon-${b.accent})` : 'none', transition: 'all .3s' }} />
          ))}
        </div>
      </div>

      {/* ticker */}
      <div style={{ position: 'relative' }}>
        <Marquee accent="yellow" speed={22}>
          <span>Lowest prices in St Pete</span><span>Everyone is welcome here</span><span>Cold beer · snacks · candy · soda</span><span>2428 Central Ave · open till 2am</span>
        </Marquee>
      </div>
    </div>
  );
}

Object.assign(window, { SignageBoard });
})();
