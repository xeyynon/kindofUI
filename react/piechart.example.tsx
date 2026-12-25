import { useState } from 'react';
import { PieChart } from './kindofui/react/piechart';

const budget = [{ label: 'Rent', value: 50 }, { label: 'Food', value: 25 }, { label: 'Travel', value: 15 }, { label: 'Savings', value: 10 }];
const areas = [{ label: 'North', value: 22 }, { label: 'East', value: 21 }, { label: 'West', value: 20 }, { label: 'South', value: 19 }, { label: 'Center', value: 18 }];

export default function App() {
  const [data, setData] = useState<'large' | 'similar'>('large');
  const [as, setAs] = useState<'pie' | 'bars'>('pie');
  const large = data === 'large';
  const finding = large ? `Rent takes 50% of the whole.${as === 'pie' ? ' The pie shows that at once.' : ''}` : as === 'pie' ? 'Which part is the largest? The pie does not show it well. Try bars.' : 'North is the largest: 22%, and East has 21%.';

  return (
    <PieChart title={large ? 'A monthly budget' : 'Orders in five areas'} note="Example data" finding={finding} parts={large ? budget : areas} as={as} controls={
      <form onSubmit={e => e.preventDefault()}>
        <div className="sw" role="radiogroup" aria-label="Data">
          <label><input type="radio" name="data" checked={large} onChange={() => setData('large')} /><span>One large part</span></label>
          <label><input type="radio" name="data" checked={!large} onChange={() => setData('similar')} /><span>Similar parts</span></label>
        </div>
        <div className="sw" role="radiogroup" aria-label="Draw it as">
          <label><input type="radio" name="as" checked={as === 'pie'} onChange={() => setAs('pie')} /><span>Pie</span></label>
          <label><input type="radio" name="as" checked={as === 'bars'} onChange={() => setAs('bars')} /><span>Bars</span></label>
        </div>
      </form>
    } />
  );
}
