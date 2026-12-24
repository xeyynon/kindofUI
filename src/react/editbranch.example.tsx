import { useState } from 'react';
import { EditableMessage } from './kindofui/react/editbranch';
import type { MessageVersion } from './kindofui/react/editbranch';

// Your model writes the answers. These are fixed texts. The word "zoo" gets no answer the first time.
const answer = (text: string) => <p>{/child|kid|zoo/i.test(text) ? 'The zoo at 9 AM, when it is cool. Then lunch, and the palace garden at 4 PM.' : 'The market at 9 AM, then the palace. Keep the afternoon free.'}</p>;
const first = <><p>The palace at 10 AM, then the market. See the sunset from Chamundi Hill.</p><p><b>You:</b> And lunch?</p><p>Eat a dosa near the market at 1 PM.</p></>;

export default function App() {
  const [versions, setVersions] = useState<MessageVersion[]>([{ text: 'Plan a day in Mysuru', replies: first }]);

  const edit = (text: string) => setVersions(all => [...all, /zoo/i.test(text) ? { text, error: 'The new question got no answer. Version 1 and its replies are still here.' } : { text, replies: answer(text) }]);
  const retry = (n: number) => setVersions(all => all.map((v, i) => i === n ? { text: v.text, replies: answer(v.text) } : v));

  return <EditableMessage versions={versions} onEdit={edit} onRetry={retry} />;
}
