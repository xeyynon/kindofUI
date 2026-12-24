import { useState } from 'react';
import { OptimisticList } from './kindofui/react/optimistic';

const tasks = [{ id: 'a', text: 'Send invoice to client' }, { id: 'b', text: 'Renew domain' }];

export default function App() {
  const [offline, setOffline] = useState(false);

  // Save the task on your server here. An error brings the Retry button.
  const save = async () => {
    await new Promise(r => setTimeout(r, 900));
    if (offline) throw new Error('offline');
  };

  return (
    <>
      <label style={{ display: 'block', margin: '4px 0 14px', fontSize: 12 }}><input type="checkbox" checked={offline} onChange={e => setOffline(e.target.checked)} /> Lose the network</label>
      <OptimisticList label="New task" listLabel="Tasks" addLabel="Add" defaultItems={tasks} onSave={save} />
    </>
  );
}
