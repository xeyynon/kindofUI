import { Duotone } from './kindofui/react/duotone';

// A drawing of a person. Use <img src="..." alt="..." /> for a real picture.
const person = 'radial-gradient(circle at 62% 32%,#eee 0 13%,transparent 13.5%),radial-gradient(ellipse 34% 30% at 62% 78%,#ccc 0 99%,transparent 100%),radial-gradient(circle at 30% 20%,#999,#222 70%)';

export default function App() {
  return (
    <Duotone media={<span style={{ background: person }} />} dark="#2b0a6b" light="#ff4f8b">
      <small>YOUR 2026</small>
      <h2 className="ti">412 hours<br />of music</h2>
    </Duotone>
  );
}
