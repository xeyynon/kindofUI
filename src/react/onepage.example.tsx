import { useId } from 'react';
import { OnePage } from './kindofui/react/onepage';

export default function App() {
  // On your own page, plain ids such as "prices" are better: people can share the address.
  const id = useId();

  return (
    <OnePage brand="Kiln Street Pottery" title="Make your first bowl" intro={<p>A small studio with six wheels. No experience needed.</p>} sections={[
      { id: `${id}-classes`, label: 'Classes', content: <><p>Wheel for beginners, Tuesday 6 PM</p><p>Hand building, Thursday 6 PM</p><p>Open studio, Saturday from 10 AM</p></> },
      { id: `${id}-prices`, label: 'Prices', content: <><p>One class: ₹900</p><p>Four classes: ₹3,200</p><p>Clay and firing are included.</p></> },
      { id: `${id}-visit`, label: 'Visit', content: <><p>14 Kiln Street, behind the post office</p><p>Bus 21 to Market Square, then 3 minutes on foot</p></> }
    ]} />
  );
}
