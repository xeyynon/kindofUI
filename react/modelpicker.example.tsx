import { useRef, useState } from 'react';
import { ModelAnswer, ModelPicker } from './kindofui/react/modelpicker';

const models = [
  { value: 'fast', label: 'Fast', note: 'Short answers in a few seconds' },
  { value: 'careful', label: 'Careful', note: 'Slower. Shows how it got the sum' },
  { value: 'device', label: 'On this device', note: 'Works offline. Less detail' }
] as const;
type Id = (typeof models)[number]['value'];

// Your server writes the answers. These are fixed texts.
const answers: Record<Id, string> = {
  fast: 'No. The total should be ₹48,300, not ₹47,300.',
  careful: 'No. Line 3 is 6 × ₹1,850. That is ₹11,100, but the quote says ₹10,100. The total should be ₹48,300.',
  device: 'No. The total is ₹1,000 too low.'
};

export default function App() {
  const [model, setModel] = useState<Id>('fast');
  const [answer, setAnswer] = useState<{ by: Id; busy?: boolean }>({ by: 'fast' });
  const ask = useRef<HTMLButtonElement>(null);
  const name = models.find(m => m.value === answer.by)?.label;
  const next = (by: Id) => { setAnswer({ by }); ask.current?.focus(); };

  return (
    <>
      <p>Is the total in this quote right?</p>
      {answer.busy
        ? <ModelAnswer failed by={`${name} is busy now. Your question was not sent.`} actions={<>
            <button type="button" className="b p" onClick={() => next('fast')}>Send with Fast</button>
            <button type="button" className="b" onClick={() => next(answer.by)}>Try {name} again</button>
          </>} />
        : <ModelAnswer by={`Answered by ${name}`}>{answers[answer.by]}</ModelAnswer>}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
        <ModelPicker label="Model" side="bottom" models={models} value={model} onValueChange={setModel} />
        <button ref={ask} type="button" onClick={() => setAnswer({ by: model })}>Ask again</button>
      </div>
    </>
  );
}
