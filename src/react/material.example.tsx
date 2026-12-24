import { useState } from 'react';
import { AppBar, ElevatedItem } from './kindofui/react/material';

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ background: '#fdf7ff', paddingBottom: 12 }}>
      <AppBar title="Inbox" onMenu={() => setOpen(!open)} />
      {open && <p style={{ margin: '12px 14px 0' }}>Your menu stands here.</p>}
      <div style={{ display: 'grid', gap: 8, padding: '12px 14px 0' }}>
        <ElevatedItem avatar="AK" title="Ananya Kapoor">Design review moved to 4 PM</ElevatedItem>
        <ElevatedItem avatar="RS" avatarColor="#386a20" title="Rohan Shah">Here are the final icons</ElevatedItem>
      </div>
    </div>
  );
}
