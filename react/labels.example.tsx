import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { LabelledField } from './kindofui/react/labels';

export default function App() {
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const email = useRef<HTMLInputElement>(null);

  const check = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ok = /\S+@\S+\.\S+/.test(email.current?.value ?? '');
    setError(ok ? '' : 'Enter a valid email address');
    setNote(ok ? 'The email address is fine.' : '');
    if (!ok) email.current?.focus();
  };

  return (
    <form noValidate onSubmit={check} style={{ display: 'grid', gap: 10 }}>
      <LabelledField label="Email" ref={email} type="email" name="email" autoComplete="email" defaultValue="asha@studio" error={error} />
      <LabelledField label="Phone" type="tel" name="phone" autoComplete="tel" />
      <div><button>Check</button></div>
      <p role="status">{note}</p>
    </form>
  );
}
