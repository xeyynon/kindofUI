import { useState } from 'react';
import { SegmentedControl, Tabs } from './kindofui/react/tabs';

const steps = { day: '6,240 steps today', week: '41,880 steps this week', month: '182,400 steps this month' };

export default function App() {
  const [period, setPeriod] = useState<keyof typeof steps>('week');

  return (
    <>
      <Tabs label="Product details" tabs={[
        { id: 'overview', label: 'Overview', content: 'Noise-cancelling headphones with 40 hours of battery.' },
        { id: 'specs', label: 'Specs', content: 'Bluetooth 5.3 · 250 g · USB‑C fast charge' },
        { id: 'reviews', label: 'Reviews (214)', content: '★★★★½ "Best I\'ve owned for the price."' }
      ]} />
      <br />
      <SegmentedControl label="Period" value={period} onValueChange={setPeriod}
        options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
      <p>{steps[period]}</p>
    </>
  );
}
