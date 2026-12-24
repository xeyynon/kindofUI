import { EstimatesTable } from './kindofui/react/estimate';

export default function App() {
  return (
    <EstimatesTable caption="Electricity, flat 12" columns={['Month', 'Use']} unit="kWh" texts={{ measured: 'Meter read:' }}
      rows={[
        { name: 'Oct', value: 412 },
        { name: 'Nov', value: 398 },
        { name: 'Dec', value: 450, estimate: { method: 'Average of the last three Decembers.', from: 380, to: 520 } }
      ]} />
  );
}
