import { useId, useRef, useState } from 'react';
import { Button } from './kindofui/react/button';

const save = () => new Promise(done => setTimeout(done, 1300)); // your request

export default function App() {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState<'publish' | 'draft' | null>(null);
  const [message, setMessage] = useState('');
  const ready = name.trim() !== '';

  const run = async (what: 'publish' | 'draft', done: string) => {
    setBusy(what); setMessage('');
    await save();
    setBusy(null); setMessage(done);
  };

  return (
    <>
      <p><label>Event name <input ref={field} value={name} onChange={e => { setName(e.target.value); setMessage(''); }} /></label></p>
      <Button busy={busy === 'publish'} busyLabel="Publishing" notReady={!ready} onNotReady={() => field.current?.focus()} aria-describedby={id}
        onClick={() => run('publish', 'The event is public.')}>Publish</Button>{' '}
      <Button look="plain" busy={busy === 'draft'} busyLabel="Saving" onClick={() => run('draft', 'Draft saved. Only you can see it.')}>Save draft</Button>{' '}
      <Button look="danger" onClick={() => { setName(''); setMessage('Draft deleted.'); }}>Delete</Button>
      <p id={id} role="status">{message || (ready ? '' : 'Add a name to publish.')}</p>
    </>
  );
}
