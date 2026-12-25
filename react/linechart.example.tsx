import { LineChart } from './kindofui/react/linechart';
import type { Line } from './kindofui/react/linechart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const libraries = [
  { name: 'Central', values: [3100, 2950, 3200, 3350, 3400, 3600, 3900, 4100, 3700, 3500, 3450, 3300] },
  { name: 'Harbour', values: [1200, 1300, 1500, 1750, 2000, 2300, 2600, 2900, 3000, 3150, 3300, 3450] },
  { name: 'Hill', values: [900, 880, 920, 900, 940, 960, 1000, 980, 950, 930, 940, 920] }
];

function sentence(shown: Line[]) {
  const changes = shown.map(l => ({ name: l.name, first: l.values[0] ?? 0, last: l.values.at(-1) ?? 0 })).sort((a, b) => Math.abs(b.last - b.first) - Math.abs(a.last - a.first)), most = changes[0];
  return most ? `${most.name} changed most: from ${most.first.toLocaleString('en')} visits in Jan to ${most.last.toLocaleString('en')} in Dec.` : 'Turn on at least one library.';
}

export default function App() {
  return (
    <LineChart title="Visits to three libraries, per month" note="Example data" finding={sentence} lines={libraries} times={months} choose="Libraries in the chart"
      hint="Point at a month or tap it to read it. With the keyboard, use the arrow keys." />
  );
}
