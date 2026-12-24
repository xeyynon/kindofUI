import { useState } from 'react';
import { AgedTable } from './kindofui/react/staledata';

const at = (hour: number, minute: number) => new Date(2026, 11, 4, hour, minute);

export default function App() {
  const [updated, setUpdated] = useState(at(9, 5));

  return (
    <>
      <AgedTable caption="Stock, Lake View store" column="Item" updated={updated} now={at(14, 10)} every={10} texts={{ column: time => `In stock at ${time}` }}
        rows={[{ name: 'Rice, 5 kg', value: 14 }, { name: 'Lentils, 1 kg', value: 32 }, { name: 'Cooking oil, 1 l', value: 9 }]} />
      <p><button type="button" onClick={() => setUpdated(at(14, 8))}>Get new numbers</button></p>
    </>
  );
}
