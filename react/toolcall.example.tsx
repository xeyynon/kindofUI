import { useEffect, useState } from 'react';
import { ToolCall } from './kindofui/react/toolcall';

// Your server runs the tool. These are fixed answers.
const good = { line: 'Looked up parcel KB-2071', back: '{ "place": "Nagpur", "due": "Friday" }', answer: 'It is in Nagpur now. It comes on Friday.' };
const none = { line: 'Parcel tracker: no answer in 10 seconds', back: 'nothing', answer: 'I cannot see your parcel now, so I do not know the day. The tracker did not answer.' };

export default function App() {
  const [works, setWorks] = useState(true);
  const [busy, setBusy] = useState(false);
  const now = works ? good : none;

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(false), 900);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <>
      <p>Where is my parcel?</p>
      <ToolCall line={busy ? 'Looking up parcel KB-2071' : now.line} failed={!busy && !works} announce={busy ? undefined : now.answer}
        details={[{ label: 'Tool', value: 'Parcel tracker, reads only' }, { label: 'Sent', value: '{ "parcel": "KB-2071" }', code: true }, { label: 'Came back', value: busy ? 'waiting' : now.back, code: true }]}>
        {!busy && now.answer}
      </ToolCall>
      <p><button type="button" onClick={() => { setWorks(!works); setBusy(true); }}>{works ? 'Ask again' : 'Try again'}</button></p>
    </>
  );
}
