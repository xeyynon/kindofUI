import { useEffect, useState } from 'react';
import { PeerCaret, PeerCursor, PeersBar, PeerSelection } from './kindofui/react/collab';

const ananya = { name: 'Ananya', initials: 'AK', color: '#f59e0b', ink: '#151821' };
const rohan = { name: 'Rohan', initials: 'RS', color: '#047857' };
const zoya = { name: 'Zoya', initials: 'ZK', color: '#7c3aed' };
const path = [{ x: 58, y: 28 }, { x: 40, y: 45 }, { x: 62, y: 60 }] as const;

export default function App() {
  const [step, setStep] = useState(0);

  // Your server sends the place of each pointer. This one is a timer.
  useEffect(() => {
    const timer = setInterval(() => setStep(s => (s + 1) % path.length), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ background: '#f3f4f7' }}>
      <PeersBar title="Q4 launch plan" label="People here now" peers={[ananya, rohan, zoya, { name: 'Kabir', initials: 'KS', color: '#475569' }, { name: 'Meera', initials: 'MI', color: '#475569' }]} />
      <div style={{ position: 'relative', minHeight: 190, margin: 12, padding: '14px 16px', background: '#fff', borderRadius: 8, overflow: 'hidden', fontSize: 12, lineHeight: 1.6 }}>
        <b>Goals</b>
        <p>Grow paid sign-ups by <PeerSelection peer={ananya}>25% in the first quarter</PeerSelection> after launch, while keeping support tickets flat.</p>
        <p>Launch in three cities first: Pune, Kochi and Indore.<PeerCaret peer={rohan} /></p>
        <PeerCursor peer={ananya} {...(path[step] ?? path[0])} />
        <PeerCursor peer={zoya} x={18} y={66} />
      </div>
    </div>
  );
}
