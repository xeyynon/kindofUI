import { useState } from 'react';
import { Comments } from './kindofui/react/comments';
import type { Comment } from './kindofui/react/comments';

const start: Comment[] = [
  { id: 'greta', author: 'Greta Paulsen', time: '2 hours ago', text: 'The new stop has no bench. My father cannot stand for ten minutes.', replies: [{ id: 'council', author: 'Samuel Okoro', role: 'city council', time: '1 hour ago', text: 'Thank you. The bench comes in week 9.' }] },
  { id: 'nadia', author: 'Nadia Benali', time: '40 minutes ago', text: 'Does line 4 stop there too?' }
];

export default function App() {
  const [comments, setComments] = useState(start);
  // In your app, send the answer to your server here.
  const reply = (id: string, text: string) => setComments(all => all.map(c => c.id === id ? { ...c, replies: [...c.replies ?? [], { id: `${id}-${c.replies?.length ?? 0}`, author: 'You', initials: 'You', time: 'now', text }] } : c));

  return (
    <>
      <h2>Comments on “Bus stop moves to Mill Lane”</h2>
      <Comments label="Comments" comments={comments} onReply={reply} />
    </>
  );
}
