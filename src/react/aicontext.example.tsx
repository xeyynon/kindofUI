import { useState } from 'react';
import { ContextList } from './kindofui/react/aicontext';
import type { ContextItem } from './kindofui/react/aicontext';

const start: ContextItem[] = [
  { id: 'quote', name: 'Quote from Mehta.pdf', detail: '4 pages', size: 12, on: true },
  { id: 'prices', name: 'Price list 2026.xlsx', detail: '2 sheets', size: 18, on: true },
  { id: 'chat', name: 'This chat', detail: '12 messages', size: 8, on: true }
];

export default function App() {
  const [items, setItems] = useState(start);
  const change = (id: ContextItem['id'], next: Partial<ContextItem>) => setItems(all => all.map(i => i.id === id ? { ...i, ...next } : i));
  const add = () => setItems(all => [...all, {
    id: 'scan', name: 'Signed scan.pdf', detail: '1 page', size: 9, on: true, error: 'No text found',
    fix: { label: 'Read it as a picture', onClick: () => change('scan', { error: undefined, fix: undefined }) }
  }]);

  return (
    <ContextList title="Used for this answer" items={items} full={items.some(i => i.id === 'scan')} onAdd={add}
      onToggle={(id, on) => change(id, { on })} onRemove={id => setItems(all => all.filter(i => i.id !== id))} />
  );
}
