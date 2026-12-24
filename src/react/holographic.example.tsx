import { HoloCard } from './kindofui/react/holographic';

export default function App() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, background: '#e9e7f5' }}>
      <HoloCard style={{ width: 230 }}>
        <span>MEMBER · 2026</span>
        <b>GOLD PASS</b>
        <span className="nm">ADITI RAO <em>Nº 004821</em></span>
      </HoloCard>
    </div>
  );
}
