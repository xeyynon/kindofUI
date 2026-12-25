import { useState } from 'react';
import { Histogram } from './kindofui/react/histogram';
import type { Bin } from './kindofui/react/histogram';

const minutes = [11, 11, 12, 13, 14, 14, 14, 14, 15, 16, 16, 17, 17, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 21, 22, 22, 22, 23, 23, 23, 24, 26, 26, 26, 28, 28, 29, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 38, 38, 39, 40, 40, 40, 40, 41, 41, 43, 43, 43, 43, 46, 46, 46, 47, 48];

function sentence(bins: Bin[]) {
  const most = Math.max(...bins.map(b => b.count)), high = bins.filter(b => b.count === most).map(b => `${b.from} to under ${b.to}`);
  // A peak is higher than what stands next to it. Bins of the same height count as one.
  const heights = bins.map(b => b.count).filter((n, i, all) => n !== all[i - 1]), peaks = heights.filter((n, i) => n > (heights[i - 1] ?? 0) && n > (heights[i + 1] ?? 0)).length;
  return `This picture has ${peaks} ${peaks > 1 ? 'peaks' : 'peak'}. ${high.length > 1 ? 'The highest bars are' : 'The highest bar is'} ${high.join(' and ')} minutes, with ${most} orders${high.length > 1 ? ' each' : ''}.`;
}

export default function App() {
  const [width, setWidth] = useState(5);

  return (
    <Histogram title="Minutes until delivery, 80 orders" note="Example data" finding={sentence} values={minutes} binWidth={width} from={0} to={60} unit="minutes" things="orders" controls={
      <label className="rg">
        <span>Bin width</span>
        <input type="range" min={2} max={15} value={width} aria-valuetext={`${width} minutes`} onChange={e => setWidth(e.target.valueAsNumber)} />
        <output>{width} minutes</output>
      </label>
    } />
  );
}
