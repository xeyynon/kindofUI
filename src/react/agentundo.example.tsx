import { useState } from 'react';
import { ActivityLog } from './kindofui/react/agentundo';
import type { LogEntry } from './kindofui/react/agentundo';

const says: Record<string, [string, string]> = {
  news: ['Done again. The 14 newsletters are in Archive.', 'Undone. The 14 newsletters are in the inbox again.'],
  review: ['Done again. The review is at 3 PM.', 'Undone. The review is at 2 PM. Asha gets a message.']
};

export default function App() {
  const [message, setMessage] = useState('');
  const [entries, setEntries] = useState<LogEntry[]>([
    { id: 'news', text: 'Moved 14 newsletters to Archive', time: '9:12' },
    { id: 'review', text: 'Moved the review from 2 PM to 3 PM', time: '9:20, then Asha: 4 PM', conflict: { text: 'Asha moved the review to 4 PM after the assistant did. Undo also removes her change.', keep: 'Keep 4 PM', undo: 'Go back to 2 PM' } },
    { id: 'agenda', text: 'Sent the agenda to 5 people', time: '9:40', final: true }
  ]);

  return (
    <ActivityLog title="What the assistant did today" entries={entries} message={message} onKeep={() => setMessage('Kept. The review stays at 4 PM.')}
      onUndoneChange={(id, undone) => { setEntries(all => all.map(e => e.id === id ? { ...e, undone, conflict: undefined, time: id === 'review' ? '9:20' : e.time } : e)); setMessage(says[id]?.[undone ? 1 : 0] ?? ''); }} />
  );
}
