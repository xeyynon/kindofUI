import { useState } from 'react';
import { SwipeDeck } from './kindofui/react/swipe';

const people = [
  { id: 1, name: 'Ishita, 26', about: 'Loves trekking', background: 'linear-gradient(160deg, #db2777, #be185d)' },
  { id: 2, name: 'Aarav, 28', about: 'Coffee and code', background: 'linear-gradient(160deg, #2563eb, #1d4ed8)' },
  { id: 3, name: 'Zoya, 25', about: 'Painter', background: 'linear-gradient(160deg, #c2410c, #9a3412)' }
];

export default function App() {
  const [left, setLeft] = useState(people);
  const [liked, setLiked] = useState<string[]>([]);

  return (
    <>
      <SwipeDeck cards={left.map(p => ({ ...p, content: <>{p.name}<small>{p.about}</small></> }))}
        left={{ label: 'Skip', icon: '✕' }} right={{ label: 'Like', icon: <span style={{ color: '#e11d48' }}>♥︎</span> }}
        onSwipe={(id, way) => {
          const person = left.find(p => p.id === id);
          if (person && way === 'right') setLiked(all => [...all, person.name]);
          setLeft(all => all.filter(p => p.id !== id));
        }}
        empty={<button type="button" onClick={() => setLeft(people)}>Start again</button>} />
      <p>Liked: {liked.join(', ') || 'nobody yet'}</p>
    </>
  );
}
