/* global React, lucide */
(function(){
const { TopBar, HomeScreen, DealsScreen, MenuScreen } = window;

function App() {
  const [route, setRoute] = React.useState('home');
  const go = (r) => { setRoute(r); window.scrollTo({ top: 0 }); };
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [route]);
  return (
    <div style={{ minHeight: '100vh', background: 'var(--ink-900)', color: 'var(--text-body)', fontFamily: 'var(--font-body)' }}>
      <TopBar route={route} go={go} />
      {route === 'home' && <HomeScreen go={go} />}
      {route === 'deals' && <DealsScreen go={go} />}
      {route === 'menu' && <MenuScreen go={go} />}
    </div>
  );
}

Object.assign(window, { App });
})();
