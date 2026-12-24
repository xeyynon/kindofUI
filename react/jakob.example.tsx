import { useState } from 'react';
import { StoreHeader } from './kindofui/react/jakob';

export default function App() {
  const [text, setText] = useState('');

  return (
    <>
      <StoreHeader brand="Shopr" homeHref="#home" cartHref="#cart" cartCount={2} onSearch={setText} />
      <p role="status">{text && `Results for ${text}`}</p>
    </>
  );
}
