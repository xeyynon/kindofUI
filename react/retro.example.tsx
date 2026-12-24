import { useState } from 'react';
import { RetroProgress, RetroWindow } from './kindofui/react/retro';

export default function App() {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, background: '#008080' }}>
      {open ? (
        <RetroWindow title="Copying files…" onClose={() => setOpen(false)}>
          <span>From 'C:\MUSIC' to 'A:\'</span>
          <RetroProgress label="Copying files" value={45} />
          <span>3 minutes remaining</span>
          <div className="btns"><button type="button" onClick={() => setOpen(false)}>Cancel</button></div>
        </RetroWindow>
      ) : <button type="button" onClick={() => setOpen(true)}>Open the window</button>}
    </div>
  );
}
