import { useState } from 'react';
import { RangeSlider } from './kindofui/react/rangeslider';
import type { Range } from './kindofui/react/rangeslider';

// The number of stays in each step of ₹500.
const stays = [2, 4, 7, 11, 15, 18, 16, 13, 10, 8, 7, 5, 4, 3, 3, 2, 2, 1, 1, 1];

export default function App() {
  const [[low, high], setPrice] = useState<Range>([2000, 7000]);
  const found = stays.reduce((sum, n, i) => i * 500 >= low && i * 500 < high ? sum + n : sum, 0);

  return (
    <RangeSlider label="Price per night" min={0} max={10000} step={500} value={[low, high]} onValueChange={setPrice}
      handles={['Lowest price', 'Highest price']} format={n => '₹' + n.toLocaleString('en-IN')} counts={stays} note={`${found} stays`} />
  );
}
