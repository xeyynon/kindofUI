import { Grain } from './kindofui/react/grain';

export default function App() {
  return (
    <Grain style={{ display: 'grid', placeItems: 'center', minHeight: 290, textAlign: 'center', color: '#2a1a10', background: 'linear-gradient(135deg,#ff8a5b,#f6c453 50%,#7bd3c1)' }}>
      <h2 className="ti">Golden hour</h2>
      <p>The same gradient as before, with grain.</p>
    </Grain>
  );
}
