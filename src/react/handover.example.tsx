import { useEffect, useState } from 'react';
import { HandOver } from './kindofui/react/handover';
import type { HandOverProps } from './kindofui/react/handover';

type Now = { state: HandOverProps['state']; message?: string; text?: string };

// Your support tool knows the line. These are fixed steps.
export default function App() {
  const [free, setFree] = useState(true);
  const [now, setNow] = useState<Now>({ state: 'offer' });

  useEffect(() => {
    if (now.state !== 'waiting') return;
    const timer = setTimeout(() => setNow({ state: 'done', message: 'Meera joined. The assistant does not write now.', text: 'Meera, support team: Hello, I have your chat and the order. I send the second ₹899 back today.' }), 1500);
    return () => clearTimeout(timer);
  }, [now.state]);

  return (
    <>
      <p>My card was charged twice</p>
      <HandOver state={now.state} message={now.message} gets={['Order 5521, two payments of ₹899', 'This chat, 2 messages']}
        onTalk={() => setNow(free ? { state: 'waiting', message: 'You are number 2 in the line. About 3 minutes.' } : { state: 'closed', message: 'Nobody is free now. The team is back tomorrow at 9 AM.' })}
        onLeave={() => { setFree(false); setNow({ state: 'offer', message: 'You left the line. The chat is still here.' }); }}
        onEmail={() => setNow({ state: 'done', message: 'Your request is saved.', text: 'The support team answers by email before 10 AM tomorrow. It has your chat and the order.' })}>
        {now.text ?? 'I can see both payments. I cannot send money back, but a person can.'}
      </HandOver>
    </>
  );
}
