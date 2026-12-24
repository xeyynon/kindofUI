import { BrokenGrid } from './kindofui/react/asym';

export default function App() {
  return (
    // Use <img src="..." alt="..." /> for a real picture.
    <BrokenGrid mark="07" title={<>Autumn<br />Collection</>} media={<div style={{ background: 'linear-gradient(150deg,#c2410c,#7c2d12)' }} />}>
      <span>Raw linen, earth tones and loose cuts.</span>
    </BrokenGrid>
  );
}
