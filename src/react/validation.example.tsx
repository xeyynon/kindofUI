import { useState } from 'react';
import { ValidatedForm } from './kindofui/react/validation';

function checkEmail(text: string) {
  if (!text.trim()) return 'Enter your email address.';
  if (!/^[^@\s]+@[^@\s]+$/.test(text.trim())) return 'Email needs an @, like name@example.com.';
  if (!/\.[a-z]{2,}$/i.test(text.trim())) return 'Email needs an ending, like .com or .in.';
  return undefined;
}

export default function App() {
  const [message, setMessage] = useState('');

  return (
    <ValidatedForm submitLabel="Create account" message={message} onSubmit={() => setMessage('Account created.') /* your request */} fields={[
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', defaultValue: 'neha@brewly', check: checkEmail, good: () => 'Looks good.' },
      { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password', defaultValue: 'Coffee1',
        check: t => t.length < 8 ? `Password needs ${8 - t.length} more character${t.length < 7 ? 's' : ''}.` : undefined,
        good: t => t.length >= 15 ? 'Good. This is a long password.' : 'Good. A longer password is stronger.',
        strength: t => [4, 7, 11, 15].filter(n => t.length >= n).length }
    ]} />
  );
}
