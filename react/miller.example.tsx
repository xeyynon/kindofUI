import { Chunks } from './kindofui/react/miller';

export default function App() {
  return (
    <>
      <p>Phone <Chunks value="9876543210" size={5} /></p>
      <p>Card <Chunks value="4821000012345678" /></p>
      <p>Bank code <Chunks value="ABCD0001234" size={[4, 4, 3]} /></p>
    </>
  );
}
