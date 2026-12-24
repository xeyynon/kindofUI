import { BarsFromZero } from './kindofui/react/zerobase';

export default function App() {
  return (
    <BarsFromZero title="Orders per month" note="Up 7% since September"
      bars={[{ label: 'Sep', value: 480 }, { label: 'Oct', value: 490 }, { label: 'Nov', value: 500 }, { label: 'Dec', value: 512 }]} />
  );
}
