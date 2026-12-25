import { useState } from 'react';
import { BulletChart } from './kindofui/react/bulletchart';

const stores = [{ label: 'Hill Road', value: 72 }, { label: 'Lake View', value: 58 }, { label: 'Station', value: 45 }, { label: 'Market', value: 31 }];

export default function App() {
  const [as, setAs] = useState<'bars' | 'gauges'>('bars');
  const [target, setTarget] = useState(60);
  const reached = stores.filter(s => s.value >= target).length, last = stores.reduce((a, s) => s.value < a.value ? s : a);

  return (
    <BulletChart title="Sales this month, thousand rupees" note="Example data" columns={['Store', 'Sales']} rows={stores} target={target} max={100} as={as}
      hint={as === 'bars' ? 'All bars start on one line, so you compare the stores at a glance. The dark line is the target.' : 'The same numbers. Round gauges do not start on one line, so the stores are harder to compare.'}
      finding={`${reached} of ${stores.length} stores reached the target.${last.value < target ? ` ${last.label} is the furthest from it.` : ''}`} controls={<>
        <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Draw it as">
          <label><input type="radio" name="as" checked={as === 'bars'} onChange={() => setAs('bars')} /><span>Bullet bars</span></label>
          <label><input type="radio" name="as" checked={as === 'gauges'} onChange={() => setAs('gauges')} /><span>Gauges</span></label>
        </div></form>
        <label className="rg"><span>Target</span><input type="range" min={20} max={90} step={5} value={target} onChange={e => setTarget(e.target.valueAsNumber)} /><output>{target}</output></label>
      </>} />
  );
}
