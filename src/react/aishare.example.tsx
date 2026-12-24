import { useState } from 'react';
import { ShareChat } from './kindofui/react/aishare';

const MESSAGES = [{ id: 1, text: 'Write a note for the next tenant' }, { id: 2, text: 'Sure. What must the note say?' }, { id: 3, text: 'My phone number is 555 0134', risky: true }];

// Your server makes the link and looks for private details. This address is an example.
export default function App() {
  const [link, setLink] = useState<string>();
  const [out, setOut] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <ShareChat title="Share this chat" messages={MESSAGES.map(m => ({ ...m, out: out && m.id === 3 }))} link={link} message={message}
      shows={`It shows ${out ? 'messages 1 and 2' : 'these 3 messages'}, but not your name, file or new messages.`}
      onCreate={() => { setLink('https://chat.example/s/7f2k'); setMessage('Message 3 has your phone number. Anyone with the link can read it.'); }}
      onLeaveOut={() => { setOut(true); setMessage('The link shows 2 messages now. A person who opened it before can still have the number.'); }}
      onTurnOff={() => { setLink(undefined); setOut(false); setMessage('The link is off. A person who copied the text still has it.'); }} />
  );
}
