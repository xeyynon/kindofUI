import { useState } from 'react';
import { StarterPrompts } from './kindofui/react/suggestions';

export default function App() {
  const [message, setMessage] = useState('');
  const [refused, setRefused] = useState(false);

  // Your model answers. Here a message that asks to book something gets a refusal.
  const send = (text: string) => { const no = /^book/i.test(text); setRefused(no); setMessage(no ? `You asked: ${text}` : `Sent: "${text}"`); };

  return (
    <StarterPrompts title="What can I help with?" prompts={['Write a polite reminder to a client', 'Explain a SQL join with an example', 'Plan 3 days in Udaipur', 'Summarise a long PDF']}
      onSend={send} message={message} onRefusalClose={() => { setRefused(false); setMessage(''); }}
      refusal={refused ? { text: 'I cannot book a table. I have no access to the restaurant.', offer: 'I can write the message for you to send.', label: 'Write the message', prompt: 'Write a message to book a table for Friday at 8' } : undefined} />
  );
}
