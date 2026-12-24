import { useState } from 'react';
import { SideDocument } from './kindofui/react/sidedoc';

// Your model makes the changes. These are fixed changes.
const cut = ' We clean the tank.', line = '\n\nQuestions? Ask at the office in block A.';

export default function App() {
  const [text, setText] = useState('There is no water on Saturday from 10 AM to 2 PM. We clean the tank. Please store water on Friday.');
  const [old, setOld] = useState<string[]>([]);
  const [message, setMessage] = useState('It is in the document. You can type in it too.');
  const [lost, setLost] = useState(false); // the assistant wrote over the time that a person typed

  const put = (next: string, said: string) => { setOld([...old, text]); setText(next); setMessage(said); };
  const shorter = () => {
    if (!text.includes(cut)) return setMessage('I found nothing to cut. The document did not change.');
    const mine = text.includes('11 AM');
    put(text.replace(cut, '').replace('11 AM', '10 AM'), mine ? 'I made it shorter, and I changed 11 AM to 10 AM.' : 'I removed one sentence. Your words did not change.');
    setLost(mine);
  };

  return (
    <SideDocument title="Water cut" text={text} onTextChange={setText} message={message}
      actions={[
        { label: 'Make it shorter', onClick: shorter },
        { label: 'Say who to ask', onClick: () => text.includes(line) ? setMessage('The last line says it already.') : put(text + line, 'I added one line at the end.') }
      ]}
      onUndo={old.length ? () => { setText(old[old.length - 1] ?? text); setOld(old.slice(0, -1)); setLost(false); setMessage('My last change is gone.'); } : undefined}
      problem={lost ? {
        text: 'You wrote 11 AM. The assistant changed it back to 10 AM.',
        choices: [
          { label: 'Put 11 AM back', onClick: () => { put(text.replace('10 AM', '11 AM'), 'Your 11 AM is back. The rest stays shorter.'); setLost(false); } },
          { label: 'Keep 10 AM', onClick: () => { setMessage('The notice says 10 AM.'); setLost(false); } }
        ]
      } : undefined}>
      <p className="q">Write a water cut notice</p>
    </SideDocument>
  );
}
