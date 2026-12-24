import { TiltCard } from './kindofui/react/threed';

export default function App() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, background: 'radial-gradient(circle at 50% 30%,#2b2f45,#0d0f18)' }}>
      <TiltCard>
        <span className="chip" aria-hidden="true" />
        <span className="num">4821 •••• •••• 0926</span>
        <span className="nm">PRIYA MENON <em>09/29</em></span>
      </TiltCard>
    </div>
  );
}
