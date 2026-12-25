import { useState } from 'react';
import { FunnelChart } from './kindofui/react/funnel';
import type { LargestLoss } from './kindofui/react/funnel';

const steps = ['Basket', 'Address', 'Payment', 'Order placed'];
const people = { All: [5000, 3600, 3030, 1971], Phone: [3000, 2100, 1680, 756], Computer: [2000, 1500, 1350, 1215] };
const start = { All: 'The largest share is lost', Phone: 'On a phone, the largest share is lost', Computer: 'On a computer, the largest share is lost' };
const devices = ['All', 'Phone', 'Computer'] as const;

export default function App() {
  const [device, setDevice] = useState<(typeof devices)[number]>('All');
  const sentence = (loss: LargestLoss | null) => loss && `${start[device]} between ${loss.from.toLowerCase()} and ${loss.to.toLowerCase()}. ${Math.round((loss.kept ?? 0) * 100)}% of all baskets become an order.`;

  return (
    <FunnelChart title="From basket to order, in one week" note="Example data" finding={sentence} steps={steps.map((label, i) => ({ label, value: people[device][i] ?? null }))} controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Device">
        {devices.map(name => <label key={name}><input type="radio" name="device" checked={device === name} onChange={() => setDevice(name)} /><span>{name}</span></label>)}
      </div></form>
    } />
  );
}
