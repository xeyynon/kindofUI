import { useState } from 'react';
import { Facets } from './kindofui/react/facets';

const shoes = [
  { name: 'Aero Run 2', brand: 'Aero', price: 2799, stars: 4.5 },
  { name: 'Aero Glide', brand: 'Aero', price: 4499, stars: 4.2 },
  { name: 'Stride Lite', brand: 'Stride', price: 1999, stars: 3.9 },
  { name: 'Stride Pro', brand: 'Stride', price: 3599, stars: 4.6 },
  { name: 'Kora Trail', brand: 'Kora', price: 3299, stars: 4.1 },
  { name: 'Kora Flex', brand: 'Kora', price: 2499, stars: 3.8 }
];
const brands = ['Aero', 'Stride', 'Kora'];

export default function App() {
  const [on, setOn] = useState(['top']);
  const found = shoes.filter(s => (!brands.some(b => on.includes(b)) || on.includes(s.brand)) && (!on.includes('cheap') || s.price < 3000) && (!on.includes('top') || s.stars >= 4));

  return (
    <Facets value={on} onValueChange={setOn} count={<><b>{found.length}</b> results</>} groups={[
      { label: 'Brand', options: brands.map(b => ({ value: b, label: b })) },
      { label: 'Price', options: [{ value: 'cheap', label: 'Under ₹3,000' }] },
      { label: 'Rating', options: [{ value: 'top', label: '4★ & up' }] }
    ]}>
      <ul>
        {found.map(s => <li key={s.name}><b>{s.name}</b><span>₹{s.price.toLocaleString('en-IN')} · ★{s.stars}</span></li>)}
        {!found.length && <li>No shoes match. Remove a filter.</li>}
      </ul>
    </Facets>
  );
}
