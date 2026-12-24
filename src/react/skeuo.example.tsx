import { LeatherPad, MetalSwitch } from './kindofui/react/skeuo';

const wood = 'repeating-linear-gradient(90deg,#8a5a34 0 14px,#7d5030 14px 28px,#94633b 28px 40px)';

export default function App() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, minHeight: 290, background: wood }}>
      <LeatherPad title="Notes">Groceries<br />Milk, eggs<br />Call Priya at 6</LeatherPad>
      <MetalSwitch label="Wi‑Fi" defaultOn />
    </div>
  );
}
