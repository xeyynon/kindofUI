import { useState } from 'react';
import { PromptBox } from './kindofui/react/promptbox';

export default function App() {
  const [files, setFiles] = useState([{ id: 'a', name: 'brief.pdf' }]);
  const [sent, setSent] = useState('');

  const send = (text: string) => {
    // Send the text and the files to your server here. When it fails, throw an error: the text and the files stay in the box.
    setSent(`Sent: "${text.slice(0, 40)}"`);
    setFiles([]);
  };

  return (
    <PromptBox placeholder="Ask anything…" defaultValue="Summarise this brief in 5 bullet points" model="Fast"
      files={files} onRemoveFile={f => setFiles(all => all.filter(x => x.id !== f.id))}
      onAttach={() => setFiles(all => [...all, { id: crypto.randomUUID(), name: 'notes.txt' }])}
      onSend={send} status={sent} />
  );
}
