import { useState } from 'react';
import { PasswordField } from './kindofui/react/password';

const common = ['password', 'password123', '123456789012345', 'qwertyuiopasdfg'];
const rules = [
  { text: '15 or more characters (spaces are fine)', test: (p: string) => p.length >= 15 },
  { text: 'Not a common password', test: (p: string) => p !== '' && !common.includes(p.toLowerCase()) }
];

export default function App() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  return (
    <form onSubmit={e => { e.preventDefault(); const ok = rules.every(r => r.test(password)); setError(ok ? '' : 'Check the rules above'); setDone(ok); }}>
      <PasswordField label="New password" rules={rules} value={password} onValueChange={p => { setPassword(p); setError(''); }} error={error} />
      <button>Create account</button> <span role="status">{done && 'Account created'}</span>
    </form>
  );
}
