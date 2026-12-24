import { GlassTabs, LiquidGlass } from './kindofui/react/liquidglass';

const picture = 'repeating-linear-gradient(60deg,rgba(255,255,255,.1) 0 14px,transparent 14px 28px),linear-gradient(150deg,#ff9966,#ff5e62 35%,#8e2de2 70%,#00c6ff)';

export default function App() {
  return (
    <div style={{ display: 'grid', alignContent: 'end', gap: 8, minHeight: 290, boxSizing: 'border-box', padding: 16, background: picture }}>
      <LiquidGlass className="np"><i className="art" aria-hidden="true" /><span className="ti"><b>Harbour Lights</b><small>The Tram Line</small></span></LiquidGlass>
      <GlassTabs current="#home" tabs={[{ label: 'Home', href: '#home', icon: '⌂' }, { label: 'Library', href: '#library', icon: '♫' }, { label: 'Radio', href: '#radio', icon: '◎' }]} />
    </div>
  );
}
