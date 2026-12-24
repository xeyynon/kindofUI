import { useState } from 'react';
import { StampCard } from './kindofui/react/goalgradient';

export default function App() {
  const [stamps, setStamps] = useState(2);
  const full = stamps === 12;

  return (
    <>
      <StampCard title="12 stamps, 2 free" total={12} stamps={stamps} />
      <p><button type="button" onClick={() => setStamps(full ? 2 : stamps + 1)}>{full ? 'Start a new card' : 'Buy a coffee'}</button></p>
    </>
  );
}
