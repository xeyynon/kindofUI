import { useState } from 'react';
import { Sidebar } from './kindofui/react/sidebar';

const groups = [
  { links: [{ label: 'Threads', href: '#threads' }, { label: 'Mentions', href: '#mentions' }] },
  { title: 'Channels', links: [{ label: '# general', href: '#general' }, { label: '# design', href: '#design' }, { label: '# launch', href: '#launch' }] },
  { title: 'Direct', links: [{ label: 'Kavya', href: '#kavya' }, { label: 'Dev', href: '#dev' }] }
];

export default function App() {
  const [page, setPage] = useState('#design');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', height: 270 }}>
      <Sidebar label="Acme team" title="Acme team" groups={groups} current={page} onLink={(href, e) => { e.preventDefault(); setPage(href); }} />
      <main style={{ padding: 12, border: '1px solid #e5e7eb' }}><b>{page.slice(1)}</b></main>
    </div>
  );
}
