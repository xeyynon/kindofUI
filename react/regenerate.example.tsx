import { useState } from 'react';
import { VersionedText } from './kindofui/react/regenerate';

// Your model writes the new versions. These are fixed texts.
const changes = [
  { label: 'Shorter', text: 'Hi Rohan, the samples are ready. Please approve them by Thursday, 5 PM.' },
  { label: 'Warmer', text: 'Hi Rohan, thank you for your patience. The sample prints look lovely. Could you approve them by Thursday at 5 PM? Then we can print on Friday.' },
  { label: 'More casual', text: 'Hi Rohan, the prints are ready! Have a look when you get a moment.', lost: true }
];

export default function App() {
  const [versions, setVersions] = useState(['Hi Rohan, the sample prints are ready. Please check them and send your approval by Thursday at 5 PM, so that we can print on Friday.']);
  const [now, setNow] = useState(0);
  const [message, setMessage] = useState('');
  const [good, setGood] = useState<number>(); // the last version with the deadline, while the new one has lost it

  const add = (text: string, said: string) => { setVersions([...versions, text]); setNow(versions.length); setMessage(said); };

  return (
    <VersionedText label="Message to Rohan" versions={versions} version={now} onVersionChange={n => { setNow(n); setGood(undefined); }} message={message}
      onEdit={(n, text) => setVersions(all => all.map((v, i) => i === n ? text : v))}
      changes={changes.map(c => ({ label: c.label, onClick: () => { add(c.text, `${c.label}. The old version is still here.`); if (c.lost) setGood(now); } }))}
      problem={good === undefined ? undefined : {
        text: 'This version lost the Thursday deadline.',
        fixes: [
          { label: `Go back to version ${good + 1}`, onClick: () => { setNow(good); setGood(undefined); setMessage(`Version ${good + 1} is back.`); } },
          { label: 'Put the deadline back', onClick: () => { add('Hi Rohan, the prints are ready! Have a look, and please approve them by Thursday at 5 PM.', 'The deadline is back.'); setGood(undefined); } }
        ]
      }} />
  );
}
