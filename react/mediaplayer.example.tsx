import { useEffect, useState } from 'react';
import { MediaPlayer } from './kindofui/react/mediaplayer';

/** Eleven bells, written into a sound file here. In your app, "src" is the address of an mp3 file. */
function tune() {
  const rate = 8000, seconds = 24, file = new Uint8Array(44 + rate * seconds).fill(128), head = new DataView(file.buffer);
  const word = (at: number, text: string) => [...text].forEach((c, i) => { file[at + i] = c.charCodeAt(0); });
  word(0, 'RIFF'); head.setUint32(4, 36 + rate * seconds, true); word(8, 'WAVEfmt '); head.setUint32(16, 16, true); head.setUint16(20, 1, true); head.setUint16(22, 1, true);
  head.setUint32(24, rate, true); head.setUint32(28, rate, true); head.setUint16(32, 1, true); head.setUint16(34, 8, true); word(36, 'data'); head.setUint32(40, rate * seconds, true);
  const bells = [[0, 196], [2.6, 196], [5.2, 196], [8, 262], [9.5, 294], [11, 330], [12.5, 392], [16, 392], [17.5, 330], [19, 294], [20.5, 262]] as const;
  for (const [start, hz] of bells) for (let i = 0; i < rate * 3 && start * rate + i < rate * seconds; i++) {
    const x = i / rate, at = 44 + Math.round(start * rate) + i;
    file[at] = file[at]! + 30 * Math.exp(-1.6 * x) * Math.min(1, x * 200) * (Math.sin(6.2832 * hz * x) + 0.5 * Math.sin(6.2832 * hz * 2.76 * x));
  }
  return URL.createObjectURL(new Blob([file], { type: 'audio/wav' }));
}

export default function App() {
  const [src, setSrc] = useState('');
  useEffect(() => { const url = tune(); setSrc(url); return () => URL.revokeObjectURL(url); }, []);

  return <MediaPlayer src={src} title="Bells of Hill Street" note="A short tune, 24 seconds" length={24} parts={[{ at: 0, text: 'Three low bells, slow' }, { at: 8, text: 'A tune that goes up' }, { at: 16, text: 'The same tune, down again' }]} />;
}
