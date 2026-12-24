import { useId, useRef, useState } from 'react';
import { ApprovePanel } from './kindofui/react/approve';

const lists = { late: { name: 'Late orders, 214 customers', button: 'Send to 214 customers', sent: 'Sent to 214 customers with late orders.' }, all: { name: 'All customers, 3,920 people', button: 'Send to 3,920 people', sent: 'Sent to 3,920 people. You cannot call it back.' } };

export default function App() {
  const id = useId();
  const result = useRef<HTMLParagraphElement>(null);
  const [list, setList] = useState<keyof typeof lists>('late');
  const [answer, setAnswer] = useState('');
  const [again, setAgain] = useState(false);

  const end = (text: string) => { setAnswer(text); setTimeout(() => result.current?.focus(), 0); };

  return (
    <>
      <p>You asked: tell the customers with late orders.</p>
      {!answer && (
        <ApprovePanel title="Send this email?" takeFocus={again} no="Do not send" yes={lists[list].button} onReject={() => end('Nothing was sent.')} onApprove={() => end(lists[list].sent)}
          warning={list === 'all' ? 'This list has every customer, not only late orders.' : undefined}
          details={[
            { label: 'Email', value: 'Your order is 2 days late' },
            { label: <label htmlFor={id}>To</label>, value: <select id={id} value={list} onChange={e => setList(e.target.value === 'all' ? 'all' : 'late')}><option value="late">{lists.late.name}</option><option value="all">{lists.all.name}</option></select> },
            { label: 'Undo', value: 'Not possible. You cannot call back an email after it goes out.' }
          ]} />
      )}
      <p ref={result} tabIndex={-1} role="status">{answer}</p>
      {answer && <button type="button" onClick={() => { setList('late'); setAgain(true); setAnswer(''); }}>Start again</button>}
    </>
  );
}
