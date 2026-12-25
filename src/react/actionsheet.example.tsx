import { useState } from 'react';
import { ActionSheet } from './kindofui/react/actionsheet';

const draft = 'Hi Farida, the hall is free on 14 February from 4 PM. I can hold it for you until Friday.';

export default function App() {
  const [asking, setAsking] = useState(false);
  const [text, setText] = useState(draft);
  const [said, setSaid] = useState('');
  const end = (words: string) => { setText(''); setSaid(words); };

  return (
    <>
      {text ? <button type="button" aria-haspopup="dialog" onClick={() => { setAsking(true); setSaid(''); }}>Cancel</button>
        : <button type="button" onClick={() => { setText(draft); setSaid(''); }}>Write again</button>}
      <h2>Reply</h2>
      <p>To: Farida Khan</p>
      <p>{text}</p>
      <p role="status">{said}</p>
      <ActionSheet open={asking} onClose={() => setAsking(false)} title="Keep this draft?" cancelLabel="Keep writing" actions={[
        { label: 'Delete draft', danger: true, onSelect: () => end('Draft deleted.') },
        { label: 'Save draft', onSelect: () => end('Draft saved.') }
      ]} />
    </>
  );
}
