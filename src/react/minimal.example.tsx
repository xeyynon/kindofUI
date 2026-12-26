import { MinimalPanel } from './kindofui/react/minimal';

export default function App() {
  return (
    <MinimalPanel label="Notes" title={<>Write less.<br />Mean more.</>}>
      <p>A blank page, a blinking cursor and nothing else in your way.</p>
      <a href="#start">Start writing →</a>
    </MinimalPanel>
  );
}
