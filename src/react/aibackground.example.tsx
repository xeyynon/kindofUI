import { useEffect, useState } from 'react';
import { BackgroundTask } from './kindofui/react/aibackground';
import type { BackgroundTaskProps } from './kindofui/react/aibackground';

const CHAT = [['What goes with lentil soup?', 'Flatbread, a lemon and a small salad.'], ['And for dessert?', 'Baked apples. They need 40 minutes in the oven.'], ['Can I make it today?', 'Yes. The soup tastes better on the next day.']] as const;

// Your server runs the task and tells the page how far it is. These are fixed steps, and shop 5 does not open the first time.
export default function App() {
  const [state, setState] = useState<BackgroundTaskProps['state']>('new');
  const [step, setStep] = useState(0);
  const [asked, setAsked] = useState(false);
  const [all, setAll] = useState(true);
  const [open, setOpen] = useState(false);
  const [talk, setTalk] = useState(0);
  const now = CHAT[talk % 3] ?? CHAT[0], more = CHAT[(talk + 1) % 3] ?? CHAT[0];

  useEffect(() => {
    if (state !== 'running') return;
    const timer = setTimeout(() => {
      if (step === 4 && !asked) { setAsked(true); setState('asking'); } else if (step === 6) setState('ready'); else setStep(step + 1);
    }, 300);
    return () => clearTimeout(timer);
  }, [state, step, asked]);

  const line = { new: 'Not started', running: `Reading shop ${step || 1} of 6`, asking: 'Stopped at 4 of 6. Two shops did not open. What now?', ready: all ? 'Report ready: 6 machines' : 'Report ready: 4 of 6 machines' }[state];
  const said = { new: '', running: 'The task runs. You can go on with the chat.', asking: line, ready: 'The report on washing machines is ready.' }[state];

  return (
    <BackgroundTask title="Compare 6 washing machines" state={state} line={line} announce={said} open={open} onOpenChange={setOpen}
      onStart={() => { setStep(0); setAll(true); setAsked(false); setState('running'); }} onStop={() => setState('new')}
      answers={[{ label: 'Finish with 4', onChoose: () => { setAll(false); setState('ready'); } }, { label: 'Try the 2 again', onChoose: () => setState('running') }]}
      reportTitle={all ? '6 washing machines' : '4 of 6 washing machines'}
      report={all ? 'Machine B costs the least in 5 years: ₹31,400 with power and water. Machine E is cheaper to buy, but it uses more water.' : 'Machine B costs the least of the 4 that I could read: ₹31,400 in 5 years. Machines C and F are not in this report.'}>
      <div className="lg"><p className="q">{now[0]}</p><p className="an">{now[1]}</p></div>
      <button type="button" className="b nx" onClick={() => setTalk(talk + 1)}>{more[0]}</button>
    </BackgroundTask>
  );
}
