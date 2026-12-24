import { useId, useState } from 'react';
import { ErrorMessage, FieldError, NotFound, OfflineBar } from './kindofui/react/errors';

export default function App() {
  const id = useId();
  const [note, setNote] = useState('');
  const [card, setCard] = useState('4821 0000 1234');
  const wrong = card.replace(/\D/g, '').length !== 16;

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <NotFound title="404" actions={[{ label: 'Back to home', onClick: () => setNote('Home') }]}>This page could not be found.</NotFound>
      <OfflineBar offline>You're offline. Changes will sync when you reconnect.</OfflineBar>
      <div>
        <label htmlFor={id} style={{ fontSize: 12 }}>Card number</label><br />
        <input id={id} value={card} onChange={e => setCard(e.target.value)} aria-invalid={wrong} aria-describedby={wrong ? `${id}-e` : undefined} />
        {wrong && <FieldError id={`${id}-e`}>Your card number is incomplete.</FieldError>}
      </div>
      <ErrorMessage title="Card declined" actions={[{ label: 'Try again', onClick: () => setNote('Trying again') }, { label: 'Use UPI', onClick: () => setNote('UPI') }]}>
        Your bank declined this payment. Try another card.
      </ErrorMessage>
      <p role="status" style={{ margin: 0 }}>{note}</p>
    </div>
  );
}
