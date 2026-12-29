import { useState } from 'react';
import { NavRail } from './kindofui/react/navrail';

const items = [{ value: 'mail', label: 'Mail', icon: '✉︎' }, { value: 'chat', label: 'Chat', icon: '☷' }, { value: 'spaces', label: 'Spaces', icon: '◫' }, { value: 'meet', label: 'Meet', icon: '◉' }] as const;
const pages = { mail: 'Inbox: 3 new messages', chat: 'Arjun: Pushed the fix', spaces: '# launch: 12 new messages', meet: 'Start a meeting', write: 'New message' };

export default function App() {
  const [page, setPage] = useState<(typeof items)[number]['value']>('mail');
  const [writing, setWriting] = useState(false);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '76px 1fr', height: 290, background: '#fef7ff' }}>
      <NavRail label="Main" items={items} value={page} onValueChange={p => { setPage(p); setWriting(false); }} action={{ label: 'Compose', icon: '✎', onClick: () => setWriting(true) }} />
      <p style={{ margin: 14 }}>{pages[writing ? 'write' : page]}</p>
    </div>
  );
}
