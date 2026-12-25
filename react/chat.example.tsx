import { useState } from 'react';
import { Chat } from './kindofui/react/chat';
import type { ChatMessage } from './kindofui/react/chat';

const start: ChatMessage[] = [
  { id: 1, from: 'other', text: 'Hi! What can I help you with today?' },
  { id: 2, from: 'me', text: 'Where is my order?' },
  { id: 3, from: 'other', text: 'Order #48213 left the warehouse today and should arrive Monday.' }
];

export default function App() {
  const [messages, setMessages] = useState(start);
  const add = (from: ChatMessage['from'], text: string) => setMessages(all => [...all, { id: all.length + 1, from, text }]);

  const send = (text: string) => {
    add('me', text);
    setTimeout(() => add('other', 'Thanks! I have passed that to the delivery team.'), 600); // your server answers here
  };

  return <Chat title="Support assistant" names={{ me: 'You', other: 'Assistant' }} messages={messages} onSend={send} quickReplies={messages.length === start.length ? ['Track package', 'Change address'] : []} />;
}
