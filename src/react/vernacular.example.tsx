import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { PageTable, StarPage } from './kindofui/react/vernacular';

export default function App() {
  const id = useId();
  const [name, setName] = useState('');
  const [book, setBook] = useState([{ id: 0, name: 'Uwe', text: 'Great tunnel!' }]);
  const sign = (e: FormEvent) => { e.preventDefault(); if (!name.trim()) return; setBook(b => [{ id: (b[0]?.id ?? 0) + 1, name: name.trim(), text: 'I was here!' }, ...b].slice(0, 3)); setName(''); };

  return (
    <StarPage title="Heike's Model Trains!!" sign="UNDER CONSTRUCTION" visitors={4127}>
      <PageTable menuTitle="MENU" links={[{ label: 'My layout', href: '#layout' }, { label: 'Photos', href: '#photos', isNew: true }, { label: 'Cool links', href: '#links' }]}>
        <p>My <b>N gauge trains</b>. New photos weekly!</p><hr />
        <form onSubmit={sign}><label htmlFor={id}><b>Sign my guestbook!</b></label><input id={id} maxLength={24} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} /><button type="submit">Sign it</button></form>
        <ul className="gb" aria-live="polite">{book.map(b => <li key={b.id}><b>{b.name}</b>: {b.text}</li>)}</ul>
      </PageTable>
    </StarPage>
  );
}
