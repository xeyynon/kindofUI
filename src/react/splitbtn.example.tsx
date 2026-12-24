import { useState } from 'react';
import { SplitButton } from './kindofui/react/splitbtn';

export default function App() {
  const [message, setMessage] = useState('');

  return (
    <>
      <SplitButton label="Send" onClick={() => setMessage('Sent.')} menuLabel="More ways to send" items={[
        { label: 'Send tomorrow at 8 AM', onSelect: () => setMessage('Sends tomorrow at 8 AM.') },
        { label: 'Send and archive', onSelect: () => setMessage('Sent and archived.') },
        { label: 'Save as draft', onSelect: () => setMessage('Saved as a draft.') }
      ]} />
      <p role="status">{message}</p>
    </>
  );
}
