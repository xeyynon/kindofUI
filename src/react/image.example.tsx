import { useState } from 'react';
import { Picture } from './kindofui/react/image';

// Use the address of your picture here. This one is a small drawing.
const nets = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160"><path fill="#f0dcc0" d="M0 0h320v92H0z"/><circle cx="236" cy="70" r="15" fill="#e39a5b"/><path fill="#5f8a94" d="M0 92h320v68H0z"/><g fill="none" stroke="#3b2c22" stroke-width="3"><path d="M40 140 92 30M136 140 92 30M92 30 24 58M92 30l72 26M176 132l34-84M242 132l-32-84M210 48l-44 18M210 48l50 18"/><path stroke-width="1" d="M24 58q34 62 70 30t70-32M44 74q50 26 100 0M166 66q24 44 46 22t48-22M180 78q34 18 66 0"/></g><path fill="#3b2c22" d="M20 140h136v5H20zM166 132h86v4h-86z"/></svg>');

export default function App() {
  const [address, setAddress] = useState(nets);

  return (
    <>
      <Picture src={address} width={320} alt="Two large fishing nets hang from wooden poles over a calm sea." caption="Fort Kochi, just before sunset" />
      <p><button type="button" onClick={() => setAddress(address === nets ? 'data:image/png;base64,AAAA' : nets)}>{address === nets ? 'Break the picture' : 'Load it again'}</button></p>
    </>
  );
}
