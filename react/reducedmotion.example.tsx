import { useState } from 'react';
import { FloatingBanner, Ticker, useReducedMotion } from './kindofui/react/reducedmotion';

export default function App() {
  const [off, setOff] = useState(false);
  const asked = useReducedMotion();

  return (
    <>
      <FloatingBanner still={off}><b>Welcome back</b></FloatingBanner>
      <Ticker still={off}>Sale ends Sunday · Free delivery over ₹999</Ticker>
      <p><label><input type="checkbox" checked={off || asked} disabled={asked} onChange={e => setOff(e.target.checked)} /> Reduce motion</label></p>
    </>
  );
}
