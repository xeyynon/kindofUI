import { useEffect, useState } from 'react';
import { AgentPlan } from './kindofui/react/agentplan';
import type { PlanStep } from './kindofui/react/agentplan';

// Your server does the work. Here each step takes a moment, and the last one fails the first time.
const plan: PlanStep[] = ['Check that the room is free', 'Move the calendar event', 'Message 8 guests', 'Change the food order'].map((text, i) => ({ id: i, text, state: 'waiting' }));

export default function App() {
  const [steps, setSteps] = useState(plan);
  const [message, setMessage] = useState('');
  const [tried, setTried] = useState(false);
  const at = steps.findIndex(s => s.state === 'working');

  const mark = (i: number, state: PlanStep['state']) => setSteps(all => all.map((s, k) => k === i ? { ...s, state } : s));
  const open = steps.findIndex(s => s.state !== 'done');
  const run = () => { mark(open, 'working'); setMessage('Working on it'); };

  useEffect(() => {
    if (at < 0) return;
    const timer = setTimeout(() => {
      const fails = at === 3 && !tried;
      setSteps(all => all.map((s, k) => k === at ? { ...s, state: fails ? 'failed' : 'done' } : k === at + 1 ? { ...s, state: 'working' } : s));
      if (fails) setTried(true);
      if (at === 3) setMessage(fails ? 'The caterer did not answer. The food is still ordered for Thursday.' : 'The lunch is on Friday.');
    }, 500);
    return () => clearTimeout(timer);
  }, [at, tried]);

  return (
    <AgentPlan title="Move the team lunch to Friday" steps={steps} message={message} onStart={run} onRetry={run}
      onPause={() => { mark(at, 'paused'); setMessage('Paused. Nothing more happens until you continue.'); }}
      onSkip={() => { mark(3, 'skipped'); setMessage('Skipped. Change the food order yourself.'); }}
      onUndo={() => { setMessage(`Undone. The lunch is on Thursday again.${steps[2]?.state === 'done' ? ' The 8 messages cannot come back.' : ''}`); setSteps(plan); setTried(false); }} />
  );
}
