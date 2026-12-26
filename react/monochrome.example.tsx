import { useState } from 'react';
import { MonoProduct } from './kindofui/react/monochrome';

const shoe = (
  <svg viewBox="0 0 120 70" role="img" aria-label="A white running shoe">
    <path d="M8 52 C20 50 34 40 44 26 L58 30 C64 40 80 44 104 46 C112 47 114 56 108 60 L14 62 C8 62 6 56 8 52Z" fill="#fff" />
    <path d="M14 62 L108 60" stroke="#000" strokeWidth="3" /><path d="M50 34 l6 2 M54 38 l6 2 M58 42 l6 2" stroke="#000" strokeWidth="2" />
  </svg>
);

export default function App() {
  const [added, setAdded] = useState(false);
  return (
    <MonoProduct picture={shoe} label="MODEL 01" title="Everyday Runner">
      <p>One colour. Zero noise.</p>
      <b>₹6,999</b>
      <button type="button" onClick={() => setAdded(!added)}>{added ? 'In the bag' : 'Add to bag'}</button>
    </MonoProduct>
  );
}
