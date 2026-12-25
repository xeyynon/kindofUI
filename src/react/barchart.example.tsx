import { useState } from 'react';
import { BarChart } from './kindofui/react/barchart';
import type { BarChartProps } from './kindofui/react/barchart';

const views: Record<string, BarChartProps> = {
  Products: {
    title: 'Cups sold in November', finding: 'Filter coffee is the highest, with 420 cups.',
    bars: [{ label: 'Filter coffee', value: 420 }, { label: 'Masala chai', value: 380 }, { label: 'Green tea', value: 210 }, { label: 'Cold brew', value: 160 }, { label: 'Hot chocolate', value: 90 }]
  },
  Months: {
    title: 'Cups sold in each month', finding: 'Nov is the highest, with 1,260 cups.', direction: 'up',
    bars: [{ label: 'Jun', value: 900 }, { label: 'Jul', value: 940 }, { label: 'Aug', value: 980 }, { label: 'Sep', value: 1050 }, { label: 'Oct', value: 1130 }, { label: 'Nov', value: 1260 }]
  },
  'Two years': {
    title: 'Cups sold in November of two years', finding: 'Filter coffee grew most: from 310 to 420 cups.', names: ['This year', 'Last year'],
    bars: [{ label: 'Filter coffee', value: 420, other: 310 }, { label: 'Masala chai', value: 380, other: 390 }, { label: 'Green tea', value: 210, other: 150 }, { label: 'Cold brew', value: 160, other: 60 }, { label: 'Hot chocolate', value: 90, other: 90 }]
  }
};

export default function App() {
  const [view, setView] = useState('Products');

  return (
    <BarChart {...views[view]!} unit="cups" note="Example data" controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="What to compare">
        {Object.keys(views).map(name => <label key={name}><input type="radio" name="view" checked={view === name} onChange={() => setView(name)} /><span>{name}</span></label>)}
      </div></form>
    } />
  );
}
