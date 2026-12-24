import { useState } from 'react';
import { CommandPalette } from './kindofui/react/cmdk';

const commands: [label: string, shortcut?: string][] = [
  ['Create issue', 'C'], ['Go to inbox', 'G I'], ['Search projects', '/'], ['Assign to me', 'I'],
  ['Change theme', '⌘ T'], ['Invite teammates'], ['Open settings', '⌘ ,'], ['Log out']
];

export default function App() {
  const [ran, setRan] = useState('');

  return (
    <CommandPalette note={ran ? `You ran: ${ran}` : 'Use ↑ and ↓, then press Enter.'}
      commands={commands.map(([label, shortcut]) => ({ label, shortcut, onRun: () => setRan(label) }))} />
  );
}
