import { BentoGrid, BentoTile } from './kindofui/react/bento';

export default function App() {
  return (
    <BentoGrid>
      <BentoTile wide tall tone="dark" label="Pro camera system" value={<>Titanium.<br />Strong. Light.</>} />
      <BentoTile label="Battery" value="22h" />
      <BentoTile tone="green" label="Chip" value="A18" />
      <BentoTile wide label="48MP Main · 5× Telephoto"><div className="bars" aria-hidden="true">{[40, 70, 55, 90, 65, 100].map(h => <i key={h} style={{ height: `${h}%` }} />)}</div></BentoTile>
      <BentoTile label="USB‑C" value="10Gb/s" />
      <BentoTile wide tone="blue" label="Action button" value="One press." />
      <BentoTile label="Colors" value="4" />
    </BentoGrid>
  );
}
