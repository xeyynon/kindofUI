import { useState } from 'react';
import { MemoryList } from './kindofui/react/aimemory';
import type { MemoryFact } from './kindofui/react/aimemory';

export default function App() {
  const [used, setUsed] = useState(true);
  const [facts, setFacts] = useState<MemoryFact[]>([
    { id: 1, text: 'You teach in a primary school', from: 'Lesson plan, 12 Nov' },
    { id: 2, text: 'You want short answers', from: 'Email help, 20 Nov' },
    { id: 3, text: 'You do not eat meat', from: 'Dinner ideas, 1 Dec' }
  ]);

  return (
    <MemoryList title="What I remember about you" facts={facts} used={used} onUsedChange={setUsed}
      onEdit={(id, text) => setFacts(all => all.map(f => f.id === id ? { id, text, from: 'Edited by you' } : f))}
      onDelete={id => setFacts(all => all.filter(f => f.id !== id))}
      onRestore={(fact, index) => setFacts(all => [...all.slice(0, index), fact, ...all.slice(index)])} />
  );
}
