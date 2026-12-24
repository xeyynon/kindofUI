import { JumpingWord, Marquee } from './kindofui/react/kinetic';

export default function App() {
  return (
    <div style={{ display: 'grid', alignContent: 'center', gap: 8, minHeight: 290, background: '#111' }}>
      <Marquee>NEW SEASON · NEW SOUND</Marquee>
      <JumpingWord>MOVE</JumpingWord>
      <Marquee reverse>LIVE 14 NOV · TICKETS OUT NOW</Marquee>
    </div>
  );
}
