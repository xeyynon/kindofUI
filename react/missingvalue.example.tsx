import { ReadingsTable } from './kindofui/react/missingvalue';

export default function App() {
  return (
    <ReadingsTable caption="Cold rooms at 14:20" columns={['Room', 'Temperature']} format={n => `${n.toFixed(1)}\u00a0°C`}
      rows={[
        { name: 'Dairy', value: 4.1 },
        { name: 'Fruit', value: 6.3 },
        { name: 'Fish', value: null, reason: 'No reading. The sensor is off.' },
        { name: 'Drinks', value: 7 }
      ]} />
  );
}
