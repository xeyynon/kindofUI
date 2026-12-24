import { GainLossChart } from './kindofui/react/colorblind';

export default function App() {
  return (
    <GainLossChart label="Profit and loss in thousand rupees" data={[
      { label: 'July', value: 70 }, { label: 'August', value: -45 }, { label: 'September', value: 85 }, { label: 'October', value: -55 }
    ]} />
  );
}
