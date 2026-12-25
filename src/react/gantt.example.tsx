import { useState } from 'react';
import { GanttChart } from './kindofui/react/gantt';

const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

export default function App() {
  const [slow, setSlow] = useState<'paint' | 'stock'>('paint');
  const [late, setLate] = useState(0);
  const who = slow === 'paint' ? 'The painting' : 'The stock';
  const tasks = [
    { id: 'paint', name: 'Painting', days: 3, late: slow === 'paint' ? late : 0 },
    { id: 'floor', name: 'Floor', days: 3, after: ['paint'] },
    { id: 'shelves', name: 'Shelves', days: 2, after: ['floor'] },
    { id: 'stock', name: 'Stock', days: 4, late: slow === 'stock' ? late : 0 },
    { id: 'fill', name: 'Fill the shop', days: 2, after: ['shelves', 'stock'] }
  ];
  const sentence = (planned: number, end: number) => !late ? `The plan: the shop is ready after day ${planned}, at the dashed line.`
    : end > planned ? `${who} is ${days(late)} late. The shop is ready after day ${end}, ${days(end - planned)} later than the plan.` : `${who} is ${days(late)} late. The shop is still ready after day ${planned}.`;

  return (
    <GanttChart title="Plan to open a shop" note="Example data" tasks={tasks} span={16} finding={sentence}
      texts={{ when: (from, to, after) => `day ${from} to ${to}${after.length ? `, after ${after.join(' and ').toLowerCase()}` : ''}` }} controls={
        <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Task that is late">
          <label><input type="radio" name="slow" checked={slow === 'paint'} onChange={() => setSlow('paint')} /><span>Painting is late</span></label>
          <label><input type="radio" name="slow" checked={slow === 'stock'} onChange={() => setSlow('stock')} /><span>Stock is late</span></label>
        </div></form>
      }>
      <label className="sl"><span>Days late</span><input type="range" min={0} max={6} value={late} onChange={e => setLate(e.target.valueAsNumber)} /><output>{late}</output></label>
    </GanttChart>
  );
}
