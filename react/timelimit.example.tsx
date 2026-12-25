import { useState } from 'react';
import { TimeLimit } from './kindofui/react/timelimit';

export default function App() {
  const [asking, setAsking] = useState(false);
  const [said, setSaid] = useState('We hold these seats for 10 minutes.');
  const end = (words: string) => { setAsking(false); setSaid(words); };

  // In your app, a timer opens the question one minute before the end.
  return (
    <>
      <h2>Garden concert, 6 June</h2>
      <p>Row F, seats 14 and 15. To pay: ₹1,800</p>
      <p role="status">{said}</p>
      <button type="button" aria-haspopup="dialog" onClick={() => setAsking(true)}>Go to the last minute</button>
      <TimeLimit open={asking} title="Do you need more time?" texts={{ more: 'Give me 10 more minutes', leave: 'Let the seats go' }}
        onMore={() => end('We hold these seats for 10 more minutes.')} onLeave={() => end('The seats are free for other people. Your choice is still here.')} onTimeUp={() => end('The time is up. We do not hold the seats any more. Your choice is still here.')}>
        {left => <>We can hold your seats for <span className="s">{left}</span> more seconds. After that, other people can buy them.</>}
      </TimeLimit>
    </>
  );
}
