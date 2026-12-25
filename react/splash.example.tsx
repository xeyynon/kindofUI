import { useEffect, useState } from 'react';
import { SplashScreen } from './kindofui/react/splash';

const waves = <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 20c6-7 12-7 18 0s12 7 18 0M6 31c6-7 12-7 18 0s12 7 18 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></svg>;

export default function App() {
  const [loading, setLoading] = useState(true);

  // In your app, this is the request for the first data.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ width: 148, height: 262, border: '5px solid #20242c', borderRadius: 22, overflow: 'hidden' }}>
      <SplashScreen loading={loading} name="Tidebook" logo={waves}>
        <div className="ap" tabIndex={0} role="region" aria-label="Tides today"><b>Malpe beach</b><p className="big">High tide 11:42</p><ul><li><span>Low</span><time>05:18</time></li><li><span>High</span><time>11:42</time></li><li><span>Low</span><time>17:55</time></li></ul></div>
      </SplashScreen>
    </div>
  );
}
