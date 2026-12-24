import { useState } from 'react';
import { Switch, SwitchList } from './kindofui/react/switch';

// Put your own request here.
const send = () => new Promise(done => setTimeout(done, 1200));

export default function App() {
  const [hall, setHall] = useState(true);
  const [heater, setHeater] = useState(false);

  return (
    <SwitchList title="Ground floor" summary={`${[hall, heater].filter(Boolean).length} on`}>
      <Switch label="Hall light" note="Changes at once" checked={hall} onCheckedChange={setHall} />
      <Switch label="Water heater" note={heater ? 'On. Hot in 15 minutes.' : 'Needs a second to start'} checked={heater}
        onCheckedChange={async on => { await send(); setHeater(on); }} />
      <Switch label="Porch camera" note="Offline. Check its plug." disabled />
    </SwitchList>
  );
}
