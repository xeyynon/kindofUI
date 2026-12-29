import { useState } from 'react';
import { Dock } from './kindofui/react/dock';

const apps = [
  { id: 'home', label: 'Home', icon: '⌂', background: 'linear-gradient(#5ac8fa, #007aff)' },
  { id: 'mail', label: 'Mail', icon: '✉︎', background: 'linear-gradient(#64d2ff, #0a84ff)' },
  { id: 'music', label: 'Music', icon: '♫', background: 'linear-gradient(#ff6b8b, #ff2d55)' },
  { id: 'photos', label: 'Photos', icon: '✿', background: 'linear-gradient(#ffd60a, #ff9f0a)' },
  { id: 'notes', label: 'Notes', icon: '✎', background: 'linear-gradient(#ffe082, #ffc107)' }
];

export default function App() {
  const [running, setRunning] = useState(['home', 'mail', 'photos']);

  return (
    <div style={{ display: 'grid', alignContent: 'end', justifyItems: 'center', height: 200, padding: 14, background: '#3b4691' }}>
      <Dock label="Apps" apps={apps.map(a => ({ ...a, running: running.includes(a.id) }))} onOpen={id => setRunning(all => all.includes(id) ? all : [...all, id])} />
    </div>
  );
}
