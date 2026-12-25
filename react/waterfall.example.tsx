import { useState } from 'react';
import { WaterfallChart } from './kindofui/react/waterfall';

const START = 40000;
const rupees = (n: number) => `₹${n.toLocaleString('en')}`;

export default function App() {
  const [skip, setSkip] = useState(false);
  const moves = [{ label: 'Sales', value: 92000 }, { label: 'Rent', value: -18000 }, { label: 'Wages', value: -35000 }, { label: 'Supplies', value: -21000 }, { label: 'New oven', value: -30000, leaveOut: skip }];

  return (
    <WaterfallChart title="Money of a small café in May" note="Example data" start={START} moves={moves} format={rupees}
      finding={end => `The café ends the month with ${rupees(end)}. That is ${rupees(Math.abs(end - START))} ${end < START ? 'less' : 'more'} than at the start${skip ? ', without the oven' : ''}.`}>
      <label className="ck"><input type="checkbox" checked={skip} onChange={e => setSkip(e.target.checked)} /><span>Leave out the oven, because it is paid once</span></label>
    </WaterfallChart>
  );
}
