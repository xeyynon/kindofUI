import { useState } from 'react';
import { NumberStepper } from './kindofui/react/numstep';

export default function App() {
  const [bags, setBags] = useState(2);

  return (
    <>
      <p><b>Filter coffee, 250 g</b><br />₹320 each</p>
      <NumberStepper label="Quantity" min={1} max={10} value={bags} onValueChange={setBags}
        tooLow="The smallest order is 1." tooHigh="The limit is 10 per order." lessLabel="One pack fewer" moreLabel="One more pack" />
      <p>Total <b>₹{(bags * 320).toLocaleString('en-IN')}</b></p>
    </>
  );
}
