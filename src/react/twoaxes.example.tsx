import { useState } from 'react';
import { TwoMeasures } from './kindofui/react/twoaxes';
import type { TwoFacts } from './kindofui/react/twoaxes';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
const orders = { name: 'Orders', values: [200, 210, 205, 220, 230, 228, 240, 250] };
const visits = { name: 'App visits', values: [4000, 4600, 5200, 5600, 6400, 7000, 7900, 8800] };
const views = {
  scales: { label: 'Two scales', say: ({ crossing }: TwoFacts) => crossing ? `The lines cross between ${crossing[0]} and ${crossing[1]}. That comes from the scales, not from the data.` : 'Now the lines do not meet. The data did not change, only the right scale.' },
  charts: { label: 'Two charts', say: () => 'Each measure has its own chart and its own scale from zero. Nothing can cross.' },
  index: { label: 'Index', say: ({ growth }: TwoFacts) => `Since January, orders grew by ${growth[0]}% and app visits by ${growth[1]}%. January is 100.` }
};
const names = ['scales', 'charts', 'index'] as const;

export default function App() {
  const [view, setView] = useState<(typeof names)[number]>('scales');
  const [end, setEnd] = useState(9000);

  return (
    <TwoMeasures note="Example data" times={months} measures={[orders, visits]} view={view} rightEnd={end} labels={4} finding={views[view].say} texts={{ read: 'Read the chart month by month' }} controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Way to show two measures">
        {names.map(name => <label key={name}><input type="radio" name="view" checked={view === name} onChange={() => setView(name)} /><span>{views[name].label}</span></label>)}
      </div></form>
    }>
      <label className={view === 'scales' ? 'sl' : 'sl off'}><span>Right scale ends at</span><input type="range" min={9000} max={18000} step={3000} value={end} onChange={e => setEnd(e.target.valueAsNumber)} /><output>{end.toLocaleString('en')}</output></label>
    </TwoMeasures>
  );
}
