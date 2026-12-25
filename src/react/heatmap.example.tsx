import { useState } from 'react';
import { HeatMap } from './kindofui/react/heatmap';

const hours = Array.from({ length: 9 }, (_, i) => ({ label: `${i + 10}:00`, short: String(i + 10) }));
const days = [
  { label: 'Monday', short: 'Mon', values: [8, 11, 19, 24, 17, 14, 18, 26, 21] },
  { label: 'Tuesday', short: 'Tue', values: [7, 12, 18, 22, 16, 13, 19, 27, 20] },
  { label: 'Wednesday', short: 'Wed', values: [9, 13, 21, 26, 18, 15, 21, 29, 23] },
  { label: 'Thursday', short: 'Thu', values: [8, 14, 22, 27, 19, 17, 24, 33, 28] },
  { label: 'Friday', short: 'Fri', values: [11, 16, 27, 34, 26, 25, 36, 48, 44] },
  { label: 'Saturday', short: 'Sat', values: [22, 34, 47, 58, 64, 61, 55, 49, 38] },
  { label: 'Sunday', short: 'Sun', values: [18, 29, 43, 52, 56, 51, 42, 31, 19] }
];

export default function App() {
  const [limit, setLimit] = useState(40);
  const [numbers, setNumbers] = useState(false);
  const all = days.flatMap(d => d.values), busy = all.filter(v => v > limit).length;

  return (
    <HeatMap title="Visitors per hour, usual week" note="Example data" columns={hours} rows={days} steps={[15, 30, 45, 60]} markOver={limit} numbers={numbers} unit="visitors"
      finding={`${busy} of ${all.length} hours have more than ${limit} visitors. The busiest is Saturday, 14:00, with 64 visitors.`} controls={<>
        <label className="rg"><span>Mark more than</span><input type="range" min={10} max={60} step={5} value={limit} onChange={e => setLimit(e.target.valueAsNumber)} /><output>{limit}</output></label>
        <label className="ck"><input type="checkbox" checked={numbers} onChange={e => setNumbers(e.target.checked)} />Show every number</label>
      </>} />
  );
}
