import { useId, useState } from 'react';
import { RadioGroup } from './kindofui/react/radio';

type Day = 'tomorrow' | 'saturday' | 'later';

export default function App() {
  const [day, setDay] = useState<Day | null>(null);
  const [error, setError] = useState<string>();

  return (
    <form onSubmit={e => { e.preventDefault(); if (!day) setError('Select a day.'); }}>
      <RadioGroup<Day | 'today'> legend="When should we bring your sofa?" name={`day-${useId()}`} error={error} value={day}
        onValueChange={next => { if (next !== 'today') setDay(next); setError(undefined); }} options={[
          { value: 'today', label: 'Today', note: 'All vans have left', disabled: true },
          { value: 'tomorrow', label: 'Tomorrow', note: '9 AM to noon', detail: '₹349' },
          { value: 'saturday', label: 'Saturday', note: 'Any time. We call you first.', detail: 'Free' },
          { value: 'later', label: 'I do not know yet' }
        ]} />
      <button>Continue</button>
    </form>
  );
}
