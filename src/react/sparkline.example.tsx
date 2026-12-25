import { useState } from 'react';
import { SparklineList } from './kindofui/react/sparkline';

const rows = [
  { label: 'Orders', values: [980, 940, 1010, 1050, 1020, 1090, 1130, 1100, 1160, 1210, 1190, 1240] },
  { label: 'Returns', values: [62, 58, 60, 55, 57, 52, 49, 51, 46, 44, 45, 41] },
  { label: 'Minutes to answer', values: [14, 15, 14, 16, 15, 17, 16, 18, 19, 18, 20, 21] }
];
const weeks = Array.from({ length: 12 }, (_, i) => String(i + 1));
const views = [['tiles', 'Tiles'], ['table', 'Table'], ['numbers', 'All numbers']] as const;

export default function App() {
  const [as, setAs] = useState<'tiles' | 'table' | 'numbers'>('tiles');

  return (
    <SparklineList title="Shop, last 12 weeks" note="Example data" rows={rows} period="12 weeks" times={weeks} heads={{ row: 'Measure', now: 'Now', change: 'Change', time: 'Week' }} as={as} controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Show as">
        {views.map(([value, name]) => <label key={value}><input type="radio" name="as" checked={as === value} onChange={() => setAs(value)} /><span>{name}</span></label>)}
      </div></form>
    } />
  );
}
