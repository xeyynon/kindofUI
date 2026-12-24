import { useState } from 'react';
import { PullToRefresh } from './kindofui/react/pulltorefresh';

const later = [['Arjun', 'Tickets are booked'], ['Mom', 'Call when free'], ['HR', 'Holiday list for 2027']] as const;

export default function App() {
  const [mail, setMail] = useState<readonly (readonly [string, string])[]>([['Priya', 'Lunch tomorrow?'], ['Bank', 'Statement for October'], ['Kabir', 'Slides attached'], ['Delivery', 'Arriving today']]);

  // Load the new messages from your server here.
  const refresh = async () => {
    await new Promise(r => setTimeout(r, 1000));
    const next = later[mail.length - 4];
    if (!next) return 'No new messages';
    setMail(all => [next, ...all]);
    return `1 new message from ${next[0]}`;
  };

  return (
    <PullToRefresh title="Inbox" buttonLabel="Refresh" loadingText="Checking for new messages" onRefresh={refresh} style={{ width: 240, height: 250, border: '1px solid #d6dae1', borderRadius: 12 }}>
      {mail.map(([from, text]) => <div key={from} className="it4"><b>{from}</b><span>{text}</span></div>)}
    </PullToRefresh>
  );
}
