import { useState } from 'react';
import { PixelButton, PixelHearts } from './kindofui/react/pixel';

export default function App() {
  const [lives, setLives] = useState(2);

  return (
    <div style={{ display: 'grid', justifyItems: 'center', alignContent: 'space-between', gap: 10, minHeight: 290, boxSizing: 'border-box', padding: 16, background: '#1a1c2c' }}>
      <PixelHearts value={lives} />
      <div style={{ display: 'grid', gap: 6 }}>
        <PixelButton main onClick={() => setLives(Math.max(0, lives - 1))}>▶︎ CONTINUE</PixelButton>
        <PixelButton onClick={() => setLives(3)}>NEW GAME</PixelButton>
        <PixelButton>OPTIONS</PixelButton>
      </div>
    </div>
  );
}
