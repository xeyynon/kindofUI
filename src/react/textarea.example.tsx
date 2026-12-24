import { useRef, useState } from 'react';
import { Textarea } from './kindofui/react/textarea';

const max = 140;

export default function App() {
  const [text, setText] = useState('The lamp came on Tuesday. The shade has a crack near the base.');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const send = () => {
    const wrong = !text.trim() ? 'Enter what is wrong.' : text.length > max ? 'Make the text shorter.' : '';
    setError(wrong);
    setSent(!wrong);
    if (wrong) form.current?.querySelector('textarea')?.focus();
  };

  return (
    <form ref={form} noValidate onSubmit={e => { e.preventDefault(); send(); }}>
      <Textarea label="What is wrong with it?" max={max} value={text} onValueChange={t => { setText(t); setError(''); setSent(false); }} error={error} />
      <button>Send report</button> <span role="status">{sent && 'Report sent'}</span>
    </form>
  );
}
