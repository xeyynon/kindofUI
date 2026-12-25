import { useState } from 'react';
import { ForecastChart } from './kindofui/react/forecast';

const known = [410, 430, 425, 450, 470, 465, 490, 500].map((value, i) => ({ time: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'][i]!, value }));
const middles = [{ time: 'Sep', middle: 512 }, { time: 'Oct', middle: 524 }, { time: 'Nov', middle: 536 }, { time: 'Dec', middle: 548 }];
// A simple model: one month ahead, the forecast is wrong by about 15 orders (one standard deviation). That grows with the square root of the months ahead.
const deviation = 15;
const choices = [{ sure: 50, times: 0.674, words: '5 of 10' }, { sure: 80, times: 1.282, words: '8 of 10' }, { sure: 95, times: 1.96, words: '19 of 20' }];

export default function App() {
  const [sure, setSure] = useState(80);
  const choice = choices.find(c => c.sure === sure)!;
  const next = middles.map(({ time, middle }, i) => { const half = choice.times * deviation * Math.sqrt(i + 1); return { time, middle, low: Math.round(middle - half), high: Math.round(middle + half) }; });
  const last = next.at(-1)!;

  return (
    <ForecastChart title="Orders per month" note="Example data" known={known} next={next} unit="orders" axis={[350, 450, 550, 650]} labels={4} texts={{ read: 'Read the chart month by month' }}
      finding={`Plan for ${last.low} to ${last.high} orders in December. If the model is right, ${choice.words} such ranges hold the real number.`} controls={
        <form onSubmit={e => e.preventDefault()}><div className="lb"><span aria-hidden="true">How sure:</span><div className="sw" role="radiogroup" aria-label="How sure the range must be">
          {choices.map(c => <label key={c.sure}><input type="radio" name="sure" checked={sure === c.sure} onChange={() => setSure(c.sure)} /><span>{c.sure}%</span></label>)}
        </div></div></form>
      } />
  );
}
