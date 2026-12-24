import { useEffect, useState } from 'react';
import { StreamingAnswer } from './kindofui/react/streaming';

// Your server sends the words. This is a fixed text.
const words = 'Layers matter most. Days in Leh are often around 20 to 25°C, but nights get cold and high passes can drop below freezing. Pack a fleece, a down jacket and thermal innerwear. Add sunscreen and sunglasses, since UV is strong at 3,500 m, and carry a refillable bottle to help with the altitude.'.split(' ');

export default function App() {
  const [count, setCount] = useState(words.length);
  const [state, setState] = useState<'writing' | 'done' | 'stopped' | 'broken'>('done');

  useEffect(() => {
    if (state !== 'writing') return;
    const timer = setTimeout(() => { setCount(count + 1); if (count + 1 >= words.length) setState('done'); }, 60);
    return () => clearTimeout(timer);
  }, [state, count]);

  return (
    <>
      <p>What should I pack for Ladakh in June?</p>
      <StreamingAnswer text={words.slice(0, count).join(' ')} state={state} onStop={() => setState('stopped')} onContinue={() => setState('writing')} onRegenerate={() => { setCount(0); setState('writing'); }} />
    </>
  );
}
