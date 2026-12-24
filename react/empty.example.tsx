import { useState } from 'react';
import { EmptyState } from './kindofui/react/empty';

const tray = (
  <svg viewBox="0 0 90 70" aria-hidden="true">
    <rect x="10" y="20" width="70" height="44" rx="6" fill="#eef1ff" stroke="#3557e0" strokeWidth="2" />
    <path d="M10 40 H32 L38 48 H52 L58 40 H80" fill="none" stroke="#3557e0" strokeWidth="2" />
    <circle cx="68" cy="14" r="8" fill="#ffd23f" />
  </svg>
);

export default function App() {
  const [connected, setConnected] = useState(false);

  if (connected) return <p>Your email is connected. New messages show up here.</p>;
  return (
    <EmptyState picture={tray} title="No messages yet" action={{ label: 'Connect email', onClick: () => setConnected(true) }}>
      When customers write in, their messages will show up here.
    </EmptyState>
  );
}
