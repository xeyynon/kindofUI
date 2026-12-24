import { useState } from 'react';
import { AppAccess } from './kindofui/react/aiaccess';
import type { AccessRight } from './kindofui/react/aiaccess';

const START: AccessRight[] = [{ id: 'see', label: 'See your events', choice: 'always' }, { id: 'change', label: 'Add and move events', choice: 'ask' }, { id: 'delete', label: 'Delete events', choice: 'never' }];
const answer = (rights: AccessRight[]) => rights[0]?.choice === 'always' ? 'You are free on Thursday from 2 PM to 5 PM.' : rights[0]?.choice === 'ask' ? 'Connected. The AI asks you before it looks at your events.' : 'Connected. But the AI cannot see your events, so it cannot answer.';

// Your server signs in to the calendar and tells what it allows. Here the second connection is one with a company rule.
export default function App() {
  const [rights, setRights] = useState(START);
  const [times, setTimes] = useState(0);
  const [on, setOn] = useState(false);
  const [limited, setLimited] = useState(false);
  const [message, setMessage] = useState('');

  const connect = () => {
    const rule = times % 2 === 1;
    setTimes(times + 1);
    setOn(true);
    setLimited(rule);
    if (rule) setRights(rights.map(r => r.id === 'see' ? r : { ...r, blocked: true }));
    setMessage(rule ? 'Your company lets the AI see events, but not change them.' : answer(rights));
  };

  return (
    <AppAccess title={on ? 'Your calendar is connected' : 'Connect your calendar?'} why={'The AI needs it to answer "When am I free on Thursday?"'} rights={rights} connected={on} limited={limited} message={message}
      onChoice={(id, choice) => { setRights(rights.map(r => r.id === id ? { ...r, choice } : r)); setMessage(on ? 'Your choice is saved.' : ''); }}
      onConnect={connect}
      onAccept={() => { setLimited(false); setMessage('The AI only reads. ' + answer(rights)); }}
      onLater={() => setMessage('Not connected. The AI cannot tell you when you are free.')}
      onDisconnect={() => { setOn(false); setLimited(false); setRights(START); setMessage('Disconnected. The AI cannot open your calendar now.'); }} />
  );
}
