import { useId } from 'react';
import { SplitScreen } from './kindofui/react/split';

export default function App() {
  const id = useId();

  return (
    <SplitScreen aside={<><b>Ledgerly</b><q>We closed our books three days faster in the first month.</q><span style={{ fontSize: 11, opacity: .8 }}>Neha, Finance lead</span></>}>
      <form onSubmit={e => e.preventDefault()}>
        <b style={{ fontSize: 16 }}>Welcome back</b>
        <div><label htmlFor={`${id}-email`}>Email</label><input id={`${id}-email`} type="email" autoComplete="email" defaultValue="neha@company.in" /></div>
        <div><label htmlFor={`${id}-pass`}>Password</label><input id={`${id}-pass`} type="password" autoComplete="current-password" /></div>
        <button type="submit">Sign in</button>
        <span style={{ color: '#666', textAlign: 'center' }}>New here? <a href="#join" style={{ color: 'inherit' }}>Create an account</a></span>
      </form>
    </SplitScreen>
  );
}
