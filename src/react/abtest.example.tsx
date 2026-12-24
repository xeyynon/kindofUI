import { ABResult } from './kindofui/react/abtest';

export default function App() {
  return (
    <ABResult
      a={{ name: 'A · Control', preview: <button type="button" className="ba">Sign up</button>, visitors: 5000, successes: 210 }}
      b={{ name: 'B · Variant', preview: <button type="button" className="bb">Start free, no card needed</button>, visitors: 5000, successes: 260 }} />
  );
}
