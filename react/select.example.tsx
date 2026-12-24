import { useEffect, useRef, useState } from 'react';
import { Select } from './kindofui/react/select';

const states = [
  { label: 'States', options: ['Goa', 'Karnataka', 'Maharashtra', 'Tamil Nadu'] },
  { label: 'Union territories', options: ['Dadra and Nagar Haveli and Daman and Diu', 'Delhi'] }
];
const cities: Record<string, string[]> = {
  Karnataka: ['Bengaluru', 'Hubballi', 'Mysuru'], Maharashtra: ['Mumbai', 'Nagpur', 'Nashik', 'Pune'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'], 'Dadra and Nagar Haveli and Daman and Diu': ['Silvassa'], Delhi: ['New Delhi']
};

export default function App() {
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<'state' | 'city' | null>(null);
  const stateField = useRef<HTMLSelectElement>(null);
  const cityField = useRef<HTMLSelectElement>(null);
  const list = cities[state] ?? [];

  // Put your own request here.
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [loading, state]);

  const send = () => {
    if (!state) { setError('state'); stateField.current?.focus(); }
    else if (list.length && !loading && !city) { setError('city'); cityField.current?.focus(); }
  };

  return (
    <form noValidate onSubmit={e => { e.preventDefault(); send(); }}>
      <Select ref={stateField} label="State" name="state" placeholder="Select a state" options={states} value={state}
        error={error === 'state' ? 'Select a state.' : undefined}
        onChange={e => { setState(e.target.value); setCity(''); setError(null); setLoading(e.target.value !== ''); }} />
      <Select ref={cityField} label="City" name="city" placeholder="Select a city" options={loading ? [] : list} value={city}
        disabled={loading || !list.length} error={error === 'city' ? 'Select a city.' : undefined}
        message={!state ? 'Select a state first.' : loading ? 'Loading cities…' : list.length ? undefined : `We have no centre in ${state} yet.`}
        onChange={e => { setCity(e.target.value); setError(null); }} />
      <button>Show centres</button>
    </form>
  );
}
