import { useEffect, useState } from 'react';
import { AquaButton, AquaProgress, AquaWindow } from './kindofui/react/aqua';

export default function App() {
  const [n, setN] = useState(0);
  const [runs, setRuns] = useState(false);
  const [remove, setRemove] = useState(false);
  const done = n === 48, busy = runs && !done;

  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => setN(x => Math.min(48, x + 1)), 60);
    return () => clearInterval(timer);
  }, [busy]);

  const press = () => { if (done) { setN(0); setRuns(false); } else setRuns(!runs); };
  const say = done ? `All 48 photos are imported.${remove ? ' The card is empty.' : ' They are still on the card.'}` : busy ? 'Importing 48 photos.' : n ? `Stopped after ${n} of 48 photos.` : 'Ready to import.';

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, padding: 14, background: 'linear-gradient(160deg,#2c5fa8,#6fa3dc 60%,#a9cbee)' }}>
      <AquaWindow title="Camera" busy={busy}>
        <div className="ph" aria-hidden="true"><i /><i /><i /></div>
        <p><b>48 photos</b> on the memory card, 212 MB</p>
        <AquaProgress label="Import" value={n} max={48} />
        <p className="say" role="status">{say}</p>
        <div className="ft">
          <label><input type="checkbox" checked={remove} onChange={e => setRemove(e.target.checked)} />Delete them from the card after the import</label>
          <AquaButton onClick={press}>{done ? 'Start over' : busy ? 'Stop' : n ? 'Go on' : 'Import'}</AquaButton>
        </div>
      </AquaWindow>
    </div>
  );
}
