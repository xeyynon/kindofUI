import { useState } from 'react';
import { Badge, CountButton } from './kindofui/react/badge';

const tray = <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.5h14v11H3zM3 11h4l1 2h4l1-2h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>;

export default function App() {
  const [unread, setUnread] = useState(98);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 16px', background: '#26303c', color: '#fff' }}>
        <b>Northline</b>
        <CountButton label="Inbox" icon={tray} count={unread} countText={n => n ? `${n} unread` : 'no unread messages'} onClick={() => setUnread(0)} />
      </div>
      <p>Lakshmi Textiles <Badge tone="red">Overdue</Badge></p>
      <p>Blue Door Cafe <Badge tone="amber">Waiting for the bank</Badge></p>
      <p>Rao and Sons <Badge tone="green">Paid</Badge></p>
      <p>Hill School <Badge>Draft</Badge></p>
      <button type="button" onClick={() => setUnread(unread + 1)}>New message</button>
    </>
  );
}
