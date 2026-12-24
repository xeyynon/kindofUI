import { useRef } from 'react';
import { SaveButton } from './kindofui/react/inlinestatus';

export default function App() {
  const tries = useRef(0);

  // Save on your server here. The first try fails, to show the message.
  const save = async () => {
    await new Promise(r => setTimeout(r, 700));
    if (++tries.current === 1) throw new Error('offline');
  };

  return (
    <>
      <p style={{ margin: '0 0 8px' }}><label>Display name<br /><input defaultValue="Asha Kumar" /></label></p>
      <SaveButton onSave={save} saving="Saving…" failed="Couldn’t save your name." again="Try again" saved="Your name is saved.">Save changes</SaveButton>
    </>
  );
}
