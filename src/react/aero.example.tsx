import { useState } from 'react';
import { AeroWindow } from './kindofui/react/aero';

const colors = [{ name: 'Sky', hue: 205, saturation: 75 }, { name: 'Leaf', hue: 150, saturation: 55 }, { name: 'Rose', hue: 350, saturation: 70 }, { name: 'Slate', hue: 220, saturation: 8 }];

export default function App() {
  const [name, setName] = useState('Sky');
  const [strength, setStrength] = useState(40);
  const [glass, setGlass] = useState(true);
  const color = colors.find(c => c.name === name);

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, padding: 14, background: 'radial-gradient(circle at 80% 20%,#b9e35a,transparent 45%),linear-gradient(135deg,#0a3f6b,#1492a6 60%,#7cc84a)' }}>
      <AeroWindow title="Window color" hue={color?.hue} saturation={color?.saturation} strength={strength} solid={!glass}>
        <label>Color of the glass <select value={name} onChange={e => setName(e.target.value)}>{colors.map(c => <option key={c.name}>{c.name}</option>)}</select></label>
        <label className="rg">Strength<input type="range" min={10} max={80} value={strength} disabled={!glass} onChange={e => setStrength(e.target.valueAsNumber)} /></label>
        <label className="ck"><input type="checkbox" checked={glass} onChange={e => setGlass(e.target.checked)} />See through the frame</label>
      </AeroWindow>
    </div>
  );
}
