import { useState } from 'react';
import { BoxPlot, boxOf } from './kindofui/react/boxplot';
import type { Box } from './kindofui/react/boxplot';

const clinics = [
  { name: 'Hill', values: [6, 9, 11, 12, 13, 14, 16, 18, 21, 24, 31] },
  { name: 'Lake', values: [12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 25] },
  { name: 'Park', values: [4, 8, 13, 17, 20, 23, 27, 32, 38, 44, 52] },
  { name: 'Dock', values: [10, 13, 16, 19, 21, 22, 24, 26, 29, 33, 40] }
];
// Each question looks for the group with the smallest number.
const questions = {
  middle: { label: 'Middle', number: (b: Box) => b.middle, say: (name: string, b: Box) => `${name} is the quickest. The middle wait is ${b.middle} minutes.` },
  half: { label: 'Middle half', number: (b: Box) => b.q3 - b.q1, say: (name: string, b: Box) => `${name} is the easiest to plan. The middle half of the visits takes ${b.q1} to ${b.q3} minutes.` },
  range: { label: 'All', number: (b: Box) => -b.high, say: (name: string, b: Box) => `${name} has the longest wait. One visit took ${b.high} minutes.` }
};
const names = ['middle', 'half', 'range'] as const;

export default function App() {
  const [show, setShow] = useState<(typeof names)[number]>('middle');
  const [dots, setDots] = useState(false);
  const question = questions[show];
  const best = clinics.flatMap(c => { const box = boxOf(c.values); return box ? [{ name: c.name, box }] : []; }).sort((a, b) => question.number(a.box) - question.number(b.box))[0]!;

  return (
    <BoxPlot title="Wait in minutes, 11 visits each" note="Example data" groups={clinics} show={show} highlight={best.name} dots={dots} format={n => `${n} min`} finding={question.say(best.name, best.box)} controls={
      <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="What to compare">
        {names.map(name => <label key={name}><input type="radio" name="show" checked={show === name} onChange={() => setShow(name)} /><span>{questions[name].label}</span></label>)}
      </div></form>
    }>
      <label className="ck"><input type="checkbox" checked={dots} onChange={e => setDots(e.target.checked)} /><span>Show each visit</span></label>
      <p className="sub">The box holds the middle half of the visits. The line in it is the middle visit. The thin lines go to the lowest and the highest.</p>
    </BoxPlot>
  );
}
