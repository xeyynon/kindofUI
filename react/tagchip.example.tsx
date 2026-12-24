import { useState } from 'react';
import { Chips, Tag } from './kindofui/react/tagchip';

const recipes = [
  { name: 'Lemon dal', tags: ['Vegetarian', '30 minutes', 'No nuts'] },
  { name: 'Peanut noodles', tags: ['Vegetarian', '30 minutes'] },
  { name: 'Fish curry with raw mango', tags: ['No nuts', '30 minutes'] },
  { name: 'Mushroom biryani', tags: ['Vegetarian', 'Good for lunch the next day'] }
];
const chips = ['Vegetarian', '30 minutes', 'No nuts', 'Good for lunch the next day'].map(t => ({ value: t, label: t }));

export default function App() {
  const [on, setOn] = useState(['30 minutes']);
  const found = recipes.filter(r => on.every(t => r.tags.includes(t)));

  return (
    <>
      <Chips label="Filter the recipes" value={on} onValueChange={setOn} note={found.length === 1 ? '1 recipe' : `${found.length} recipes`}
        chips={[...chips, { value: 'Gluten free', label: 'Gluten free', whyNot: 'There is no gluten free recipe this week.' }]} />
      {found.map(r => <p key={r.name}>{r.name}<br />{r.tags.map(t => <span key={t}><Tag>{t}</Tag> </span>)}</p>)}
      {!found.length && <p>No recipe has all of these.</p>}
    </>
  );
}
