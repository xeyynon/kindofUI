import { useState } from 'react';
import { SearchHome } from './kindofui/react/searchfirst';

const all = ['Paneer butter masala', 'Palak paneer', 'Pav bhaji', 'Poha', 'Masala chai', 'Dal makhani', 'Dosa batter'].map(name => ({ id: name, name, kind: 'Recipe' }))
  .concat([{ id: 'paneer', name: 'Paneer', kind: 'Ingredient' }, { id: 'anita', name: 'Chef Anita Rao', kind: 'Chef' }, { id: 'rohan', name: 'Chef Rohan Iyer', kind: 'Chef' }]);

export default function App() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState('');
  const text = query.trim().toLowerCase();
  const places = text ? all.filter(p => p.name.toLowerCase().includes(text)).slice(0, 4) : all.slice(0, 3);

  return (
    <>
      <SearchHome brand="find" label="Search recipes" placeholder="Search recipes, chefs, ingredients" query={query} onQueryChange={setQuery} places={places} listTitle={text ? undefined : 'Trending'}
        onOpen={p => setOpen(p.name)} recent={{ title: 'Recent:', words: ['paneer', 'dal makhani', 'chai'] }} empty={'No results. Try "paneer" or "chai".'} />
      {open && <p>Open: {open}</p>}
    </>
  );
}
