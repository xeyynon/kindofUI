import { useState } from 'react';
import { CandlestickChart } from './kindofui/react/candlestick';
import type { Candle } from './kindofui/react/candlestick';

// First, highest, lowest and last price of each working day.
const prices: [number, number, number, number][] = [[100, 103, 99, 102], [102, 104, 101, 103], [103, 104, 98, 99], [99, 101, 97, 100], [100, 105, 100, 104], [104, 107, 103, 106], [106, 108, 104, 105], [105, 106, 101, 102], [102, 103, 98, 99], [99, 102, 98, 101], [101, 103, 100, 102], [102, 106, 101, 105], [105, 109, 104, 108], [108, 109, 105, 106], [106, 110, 106, 109]];
const day = (i: number) => 4 + i + 2 * Math.floor(i / 5);
const days: Candle[] = prices.map((p, i) => ({ name: `${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i % 5]} ${day(i)} May`, label: i % 5 ? undefined : `${day(i)} May`, prices: p }));
// A week takes the first price of its first day and the last price of its last day.
const weeks: Candle[] = [0, 5, 10].map(i => {
  const week = prices.slice(i, i + 5), name = `${day(i)} to ${day(i + 4)}`;
  return { name: `${name} May`, label: name, prices: [week[0]![0], Math.max(...week.map(p => p[1])), Math.min(...week.map(p => p[2])), week[4]![3]] };
});

export default function App() {
  const [size, setSize] = useState<'day' | 'week'>('day');
  const candles = size === 'day' ? days : weeks;
  const rose = candles.filter(c => c.prices && c.prices[3] >= c.prices[0]).length;

  return (
    <CandlestickChart title="Price of one share, three weeks in May" note="Example data" candles={candles} finding={`${rose} of ${candles.length} ${size}s rose. The price went from ${prices[0]![0]} to ${prices.at(-1)![3]}.`} controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="One candle for each">
        <label><input type="radio" name="size" checked={size === 'day'} onChange={() => setSize('day')} /><span>Days</span></label>
        <label><input type="radio" name="size" checked={size === 'week'} onChange={() => setSize('week')} /><span>Weeks</span></label>
      </div></form>
    } />
  );
}
