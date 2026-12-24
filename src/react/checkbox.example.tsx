import { useState } from 'react';
import { CheckboxGroup } from './kindofui/react/checkbox';

export default function App() {
  const [parts, setParts] = useState(['messages']);
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);

  return (
    <form onSubmit={e => { e.preventDefault(); if (parts.length) setSent(true); else setError('Select at least one item to download.'); }}>
      <CheckboxGroup legend="Download your data" hint="Select everything that you want in the file." all="Everything" name="parts" error={error}
        value={parts} onValueChange={next => { setParts(next); setError(undefined); setSent(false); }} options={[
          { value: 'messages', label: 'Messages', detail: '42 MB' },
          { value: 'photos', label: 'Photos and videos', detail: '1.8 GB' },
          { value: 'posts', label: 'Posts, comments and reactions that you shared in groups', detail: '6 MB' },
          { value: 'calls', label: 'Call history', note: 'Not available. We delete it after 30 days.', disabled: true }
        ]} />
      <button>Request file</button> <span role="status">{sent && 'We will email a link to your file.'}</span>
    </form>
  );
}
