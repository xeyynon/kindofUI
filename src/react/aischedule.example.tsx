import { useEffect, useState } from 'react';
import { ScheduledTask } from './kindofui/react/aischedule';
import type { TaskRun } from './kindofui/react/aischedule';

const DATES: Record<string, string> = { Monday: '5 January', Tuesday: '6 January', Wednesday: '31 December', Thursday: '1 January', Friday: '2 January' };
const OLD: TaskRun[] = [{ id: 2, when: '29 December, 8 AM', result: 'Did not run', failed: true }, { id: 1, when: '22 December, 8 AM', result: '5 invoices' }];

// Your server keeps the time and runs the task. These are fixed results.
export default function App() {
  const [day, setDay] = useState('Monday');
  const [time, setTime] = useState('8 AM');
  const [paused, setPaused] = useState(false);
  const [missed, setMissed] = useState(true);
  const [busy, setBusy] = useState(false);
  const [runs, setRuns] = useState(OLD);
  const [message, setMessage] = useState('You did not get the list on 29 December. Your daily limit was used up at 8 AM.');

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => {
      setBusy(false);
      setMissed(false);
      setRuns(all => [{ id: 3, when: 'Today, 9:20 AM', result: '3 invoices' }, ...all.filter(r => r.id !== 3)].slice(0, 2));
      setMessage('Done. 3 invoices are not paid. The list is in your email.');
    }, 900);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <ScheduledTask title="Unpaid invoices" task={'"Email me the invoices that nobody paid"'} days={Object.keys(DATES)} times={['8 AM', '1 PM', '6 PM']} day={day} time={time}
      onSchedule={(d, h) => { setDay(d); setTime(h); setMessage(`Saved. The task is set for ${d} at ${h}.`); }}
      next={paused ? 'Paused. No next run.' : `Next run: ${day}, ${DATES[day]}, ${time}`} runs={runs} missed={missed} message={message}
      paused={paused} onPaused={p => { setPaused(p); setMessage(p ? 'The task waits until you resume it. Nothing was deleted.' : 'The task runs again.'); }}
      onRun={() => { if (busy) return; setBusy(true); setMessage('Looking for unpaid invoices'); }}
      onSkip={() => { setMissed(false); setMessage('This run stays out.'); }} />
  );
}
