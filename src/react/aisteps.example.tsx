import { useEffect, useState } from 'react';
import { AiSteps } from './kindofui/react/aisteps';

// Your server sends the steps. These are fixed texts.
const work = [
  { id: 1, now: 'Reading the travel policy', text: 'Read the travel policy', result: '₹1,200 a trip' },
  { id: 2, now: 'Opening the July receipts', text: 'Opened the July receipts', result: '6 rides' },
  { id: 3, now: 'Comparing each ride', text: 'Compared each ride', result: '1 over the limit' }
];

export default function App() {
  const [done, setDone] = useState(work.length); // how many steps are ready
  const step = work[done];

  useEffect(() => {
    if (!step) return;
    const timer = setTimeout(() => setDone(done + 1), 800);
    return () => clearTimeout(timer);
  }, [done, step]);

  return (
    <>
      <p>Can I claim my July cab rides?</p>
      <AiSteps defaultOpen line={step ? step.now : 'Checked 3 things in 4 seconds'} announce={step ? undefined : 'The answer is ready.'}
        steps={work.slice(0, done + 1).map((s, i) => ({ id: s.id, text: s.text, result: i < done ? s.result : undefined }))}>
        {!step && 'You can claim 5 of the 6 rides. The ride on 19 July cost ₹1,450, and the limit is ₹1,200 a trip.'}
      </AiSteps>
      <p><button type="button" onClick={() => setDone(step ? work.length : 0)}>{step ? 'Show the answer' : 'Ask again'}</button></p>
    </>
  );
}
