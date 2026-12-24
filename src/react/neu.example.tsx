import { SoftDial, SoftPanel, SoftToggle } from './kindofui/react/neu';

export default function App() {
  return (
    <SoftPanel>
      <SoftDial label="Volume" value={72} />
      <div className="col">
        <SoftToggle defaultPressed>Bass boost</SoftToggle>
        <SoftToggle>Night mode</SoftToggle>
        <SoftToggle>Shuffle</SoftToggle>
      </div>
    </SoftPanel>
  );
}
