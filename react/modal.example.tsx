import { useState } from 'react';
import { Modal, Toast } from './kindofui/react/modal';

export default function App() {
  const [asking, setAsking] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const cancel = () => setAsking(false);

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => { setAsking(true); setDeleted(false); }}>Delete project</button>

      <Modal open={asking} onClose={cancel} title={'Delete "Q4 launch site"?'} actions={<>
        <button type="button" onClick={cancel}>Cancel</button>
        <button type="button" className="del" onClick={() => { setAsking(false); setDeleted(true); }}>Delete</button>
      </>}>
        <span>This removes all 24 files. You can undo for 10 seconds.</span>
      </Modal>

      <Toast open={deleted} onClose={() => setDeleted(false)} action={{ label: 'Undo', onClick: () => { /* bring the project back */ } }}>
        Project deleted
      </Toast>
    </>
  );
}
