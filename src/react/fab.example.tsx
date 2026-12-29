import { useState } from 'react';
import { SpeedDial } from './kindofui/react/fab';

export default function App() {
  const [note, setNote] = useState('Nothing yet');

  return (
    <div style={{ position: 'relative', height: 230 }}>
      <p>New note: {note}</p>
      <SpeedDial label="Create" actions={[
        { label: 'Photo', icon: '◉', onClick: () => setNote('Photo') },
        { label: 'Checklist', icon: '☑︎', onClick: () => setNote('Checklist') },
        { label: 'Voice note', icon: '♪', onClick: () => setNote('Voice note') }
      ]} />
    </div>
  );
}
