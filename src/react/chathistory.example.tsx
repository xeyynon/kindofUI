import { useState } from 'react';
import { ChatHistory, Marked } from './kindofui/react/chathistory';

const chats = [
  { id: 1, title: 'Packing list for Coorg', date: 'Today', messages: ['What do I pack for three days of rain?', 'Take a rain jacket, a dry bag for your phone and socks for six days.'] },
  { id: 2, title: 'Email to the landlord', date: 'Yesterday', messages: ['Ask him to repair the geyser this week.', 'Hello Mr Rao, the geyser gives no hot water. Can you send someone this week?'] },
  { id: 3, title: 'Stock report in SQL', date: '3 Dec', messages: ['How do I show items with no sales?', 'Use a left join from items to sales. Keep the rows where the sale is null.'] },
  { id: 4, title: 'Kitchen tap', date: '9 Oct', messages: ['The tap drips all night. What can I do?', 'The washer is worn. Close the valve under the sink, then fit a new washer.'] },
  { id: 5, title: 'Birthday gift', date: '2 Sep', messages: ['Ideas for my mother, below ₹3,000?', 'A brass lamp, a cotton saree or a class in pottery.'] }
];

export default function App() {
  const [older, setOlder] = useState(false);
  const [open, setOpen] = useState<{ id: string | number; word: string }>();
  const chat = chats.find(c => c.id === open?.id);

  return (
    <>
      <ChatHistory title="Your chats" searchLabel="Search your chats" chats={older ? chats : chats.slice(0, 3)} onOpen={(id, word) => setOpen({ id, word })}
        missing={older ? undefined : { text: 'Chats before December did not load. This search can miss some.', button: 'Load older chats', onLoad: () => setOlder(true) }} />
      {chat && open && (
        <section aria-label="Open chat">
          <b>{chat.title}</b>
          {chat.messages.map(m => <p key={m}><Marked text={m} word={open.word} /></p>)}
          <button type="button" onClick={() => setOpen(undefined)}>Close</button>
        </section>
      )}
    </>
  );
}
