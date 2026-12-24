import { useEffect, useState } from 'react';
import { LoadingButton, ProgressBar, ProgressRing, Spinner, TypingDots } from './kindofui/react/loaders';

export default function App() {
  const [sent, setSent] = useState(0); // percent
  const [state, setState] = useState<'ready' | 'saving' | 'saved'>('ready');

  // Your upload says how far it is. This one is a timer.
  useEffect(() => {
    if (sent >= 100) return;
    const timer = setTimeout(() => setSent(sent + 2), 60);
    return () => clearTimeout(timer);
  }, [sent]);
  useEffect(() => {
    if (state === 'ready') return;
    const timer = setTimeout(() => setState(state === 'saving' ? 'saved' : 'ready'), 1500);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}><Spinner label="Loading messages" /><TypingDots label="Asha is typing" /><ProgressRing value={sent} label="Upload of report.pdf" /></div>
      <ProgressBar value={sent} label="Upload of report.pdf" text={sent >= 100 ? 'Upload complete' : `${(sent * 0.042).toFixed(1)} of 4.2 MB`} />
      <LoadingButton busy={state === 'saving'} busyLabel="Saving…" onClick={() => setState('saving')}>{state === 'saved' ? 'Saved ✓' : 'Save changes'}</LoadingButton>
    </div>
  );
}
