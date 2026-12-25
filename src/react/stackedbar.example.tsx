import { useState } from 'react';
import { StackedBarChart } from './kindofui/react/stackedbar';

const rows = [
  { label: 'Hill Road', values: [120, 90, 90] },
  { label: 'Lake View', values: [100, 60, 40] },
  { label: 'Station', values: [100, 200, 100] },
  { label: 'Market', values: [50, 75, 125] }
];

export default function App() {
  const [shares, setShares] = useState(false);

  return (
    <StackedBarChart title={`How people order, ${shares ? 'share of each store' : 'number of orders'}`} note="Example data"
      finding={shares ? 'The app has its largest share at Lake View: 50% of 200 orders.' : 'Station has the most orders: 400.'}
      parts={['App', 'Website', 'Phone']} rows={rows} shares={shares} unit="orders" controls={
        <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Show the orders as">
          <label><input type="radio" name="show" checked={!shares} onChange={() => setShares(false)} /><span>Amounts</span></label>
          <label><input type="radio" name="show" checked={shares} onChange={() => setShares(true)} /><span>Shares</span></label>
        </div></form>
      } />
  );
}
