import { useState } from 'react';
import { SlopeChart } from './kindofui/react/slopechart';

const shops = [
  { name: 'Airport', before: 52, after: 71 }, { name: 'Harbour', before: 64, after: 68 }, { name: 'Market', before: 58, after: 49 },
  { name: 'Museum', before: 75, after: 83 }, { name: 'Station', before: 47, after: 63 }, { name: 'Park', before: 70, after: 69 }
];
const change = (s: (typeof shops)[number]) => s.after - s.before;
const better = shops.filter(s => change(s) > 0).sort((a, b) => change(b) - change(a)), worse = shops.filter(s => change(s) < 0).sort((a, b) => change(a) - change(b));
const from = (s: (typeof shops)[number]) => `${s.name}, from ${s.before}% to ${s.after}%`;
const views = {
  all: { label: 'All', mark: () => true, sentence: `${better.length} of ${shops.length} shops got better, and ${worse.length} got worse.` },
  up: { label: 'Better', mark: (c: number) => c > 0, sentence: `The largest gain is at ${from(better[0]!)}.` },
  down: { label: 'Worse', mark: (c: number) => c < 0, sentence: `The largest loss is at ${from(worse[0]!)}.` }
};
const names = ['all', 'up', 'down'] as const;

export default function App() {
  const [view, setView] = useState<(typeof names)[number]>('all');

  return (
    <SlopeChart title="Answered within a day, in %" note="Example data" columns={['Before the help desk', 'After']} rows={shops} mark={views[view].mark} finding={views[view].sentence} controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Shops to mark">
        {names.map(name => <label key={name}><input type="radio" name="view" checked={view === name} onChange={() => setView(name)} /><span>{views[name].label}</span></label>)}
      </div></form>
    } />
  );
}
