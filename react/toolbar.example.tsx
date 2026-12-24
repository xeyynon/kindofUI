import { useState } from 'react';
import { Toolbar } from './kindofui/react/toolbar';

type Photo = { turn: number; flip: boolean; shape: string };

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 20 20" aria-hidden="true"><path d={d} /></svg>;

export default function App() {
  const [steps, setSteps] = useState<Photo[]>([{ turn: 0, flip: false, shape: 'full' }]);
  const [at, setAt] = useState(0);
  const now = steps[at]!;
  const change = (part: Partial<Photo>) => { setSteps([...steps.slice(0, at + 1), { ...now, ...part }]); setAt(at + 1); };

  return (
    <>
      <Toolbar label="Photo tools" hint="Point at a tool to see its name" tools={[
        { label: 'Rotate right', icon: <Icon d="M15.5 10a5.5 5.5 0 1 1-2-4.2M14 2.5v4h-4" />, onClick: () => change({ turn: now.turn + 90 }) },
        { label: 'Flip', icon: <Icon d="M10 3v14M7.5 6v8L3 14zM12.5 6v8l4.5 0z" />, pressed: now.flip, onClick: () => change({ flip: !now.flip }) },
        { label: 'Shape', value: now.shape, onValueChange: shape => change({ shape }), options: [
          { value: 'full', label: 'Full, original shape', icon: 'Full' }, { value: '1:1', label: '1:1, square', icon: '1:1' }, { value: '16:9', label: '16:9, wide', icon: '16:9' }] },
        { label: 'Undo', icon: <Icon d="M7 4 3.5 7.5 7 11M4 7.5h8a4 4 0 0 1 0 8H8" />, disabled: at === 0, onClick: () => setAt(at - 1) },
        { label: 'Redo', icon: <Icon d="m13 4 3.5 3.5L13 11M16 7.5H8a4 4 0 0 0 0 8h4" />, disabled: at === steps.length - 1, onClick: () => setAt(at + 1) }
      ]} />
      <p>Turned {now.turn}°, {now.flip ? 'flipped' : 'not flipped'}, shape {now.shape}</p>
    </>
  );
}
