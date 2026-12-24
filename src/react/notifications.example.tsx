import { useState } from 'react';
import { Notifications } from './kindofui/react/notifications';

export default function App() {
  const [read, setRead] = useState(false);

  return (
    <Notifications align="start" onMarkAllRead={() => setRead(true)} items={[
      { id: 1, sign: 'AK', color: '#9a5b00', text: <><b>Ananya</b> commented on <b>Pricing page</b></>, time: '2 min ago', unread: !read },
      { id: 2, sign: 'RS', color: '#047857', text: <><b>Rohan</b> assigned you <b>Fix login timeout</b></>, time: '18 min ago', unread: !read },
      { id: 3, sign: 'ZK', color: '#7c3aed', text: <><b>Zoya</b> mentioned you in <b># design</b></>, time: '1 hr ago', unread: !read },
      { id: 4, sign: 'KS', color: '#64748b', text: <><b>Kabir</b> shared <b>Q4 plan</b></>, time: 'Yesterday' }
    ]} />
  );
}
