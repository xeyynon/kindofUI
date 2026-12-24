import { useState } from 'react';
import { CodeInput, VerifyPanel } from './kindofui/react/auth';

export default function App() {
  const [code, setCode] = useState('48');
  const [verified, setVerified] = useState(false);
  const [way, setWay] = useState('');

  return (
    <VerifyPanel title="Verify it's you" text="We sent a 6-digit code to +91 98•••• 4210" verified={verified}
      status={way || (verified ? 'Code verified ✓' : 'The code works for 10 minutes')}
      others={{ or: 'or', options: [{ label: 'Use a passkey instead', onClick: () => setWay('Waiting for your passkey') }, { label: 'Email me a sign-in link', onClick: () => setWay('We sent you a link') }] }}>
      <CodeInput label="6-digit code" value={code} verified={verified} onValueChange={c => { setCode(c); setVerified(false); }}
        onComplete={() => setVerified(true) /* ask your server first */} />
    </VerifyPanel>
  );
}
