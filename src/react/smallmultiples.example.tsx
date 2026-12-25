import { useState } from 'react';
import { SmallMultiples } from './kindofui/react/smallmultiples';

const stores = [
  { name: 'Central', values: [82, 84, 83, 88, 91, 96] },
  { name: 'Harbour', values: [60, 64, 70, 77, 81, 88] },
  { name: 'Station', values: [45, 43, 40, 36, 33, 30] },
  { name: 'Market', values: [25, 24, 26, 25, 27, 26] },
  { name: 'Hill Road', values: [12, 13, 12, 14, 13, 14] },
  { name: 'Airport', values: [8, 9, 11, 12, 14, 16] }
];

export default function App() {
  const [scale, setScale] = useState<'same' | 'own'>('same');

  return (
    <SmallMultiples title="Orders a day in six stores" note="Example data" charts={stores} times={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} scale={scale} hint="Point at a store or tap it to read it. With the keyboard, use the arrow keys."
      finding={scale === 'same' ? 'Harbour gained most: from 60 to 88 orders a day.' : 'Now Hill Road looks as large as Central. But it sells 14 a day, not 96.'} controls={
        <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Draw six stores with">
          <label><input type="radio" name="scale" checked={scale === 'same'} onChange={() => setScale('same')} /><span>Same scale</span></label>
          <label><input type="radio" name="scale" checked={scale === 'own'} onChange={() => setScale('own')} /><span>Own scales</span></label>
        </div></form>
      } />
  );
}
