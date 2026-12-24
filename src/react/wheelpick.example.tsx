import { useState } from 'react';
import { WheelPicker } from './kindofui/react/wheelpick';

const hours = Array.from({ length: 24 }, (_, i) => i);
const minutes = Array.from({ length: 12 }, (_, i) => i * 5);

export default function App() {
  const [time, setTime] = useState<readonly number[]>([7, 30]);

  return (
    <WheelPicker label="Alarm" title={<>Wake me at {time.map(n => String(n).padStart(2, '0')).join(':')}</>}
      hint="Scroll a column, tap a number, or use the arrow keys." value={time} onValueChange={setTime}
      columns={[{ label: 'Hour', values: hours }, { label: 'Minute', values: minutes }]} />
  );
}
