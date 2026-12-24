import { useState } from 'react';
import { DarkPlayer } from './kindofui/react/darkui';

const tracks = [
  { title: 'Midnight Drive', artist: 'Lofi Collective', length: 198 },
  { title: 'Neon Rain', artist: 'Lofi Collective', length: 176 },
  { title: 'Slow Tide', artist: 'Lofi Collective', length: 242 }
] as const;

export default function App() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const go = (step: number) => setAt((at + step + tracks.length) % tracks.length);

  return (
    <DarkPlayer track={tracks[at] ?? tracks[0]} queue={tracks.slice(at + 1)} position={at ? 0 : 84} playing={playing} onPlayingChange={setPlaying} onPrevious={() => go(-1)} onNext={() => go(1)}
      art={<div style={{ background: 'conic-gradient(from 210deg,#ff5f6d,#ffc371,#47cacc,#7f5af0,#ff5f6d)' }} />} />
  );
}
