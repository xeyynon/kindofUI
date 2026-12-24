import { useId, useState } from 'react';
import { ErrorSummary, SummaryField } from './kindofui/react/errsummary';

const checks = {
  name: (v: string) => v ? '' : 'Enter your full name',
  email: (v: string) => /\S+@\S+\.\S+/.test(v) ? '' : 'Enter an email address like name@example.com',
  phone: (v: string) => /^\d{10}$/.test(v) ? '' : 'Enter a phone number with 10 digits'
};
type Name = keyof typeof checks;
const names: readonly Name[] = ['name', 'email', 'phone'];

export default function App() {
  const id = useId();
  const [values, setValues] = useState<Record<Name, string>>({ name: '', email: 'asha@studio', phone: '98765' });
  const [attempt, setAttempt] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({});

  const send = () => {
    setErrors(Object.fromEntries(names.map(n => [n, checks[n](values[n])])));
    setAttempt(attempt + 1);
  };
  const field = (name: Name, label: string) => (
    <SummaryField id={`${id}-${name}`} label={label} value={values[name]} error={errors[name]} onChange={e => setValues({ ...values, [name]: e.target.value })} />
  );

  return (
    <form noValidate onSubmit={e => { e.preventDefault(); send(); }} style={{ display: 'grid', gap: 8 }}>
      <ErrorSummary title="There is a problem" attempt={attempt} errors={names.flatMap(n => errors[n] ? [{ fieldId: `${id}-${n}`, message: errors[n] }] : [])} />
      {field('name', 'Full name')}
      {field('email', 'Email')}
      {field('phone', 'Phone')}
      <button style={{ justifySelf: 'end' }}>Continue</button>
    </form>
  );
}
