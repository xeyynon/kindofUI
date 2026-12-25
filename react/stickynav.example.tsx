import { useId, useState } from 'react';
import { Navbar } from './kindofui/react/stickynav';

const links = [{ label: 'Shop', href: '#shop' }, { label: 'Learn', href: '#learn' }, { label: 'Cart (2)', href: '#cart' }];

export default function App() {
  const main = useId();
  const [page, setPage] = useState('#shop');

  return (
    <div role="region" aria-label="Page" tabIndex={0} style={{ height: 230, overflowY: 'auto' }}>
      <Navbar brand="Brewly" label="Main" skipTo={main} links={links} current={page} onLink={(href, e) => { e.preventDefault(); setPage(href); }} />
      <div id={main} tabIndex={-1} style={{ padding: 14 }}>
        <b>Single-origin coffee, roasted weekly</b>
        <p>We roast on Monday and send on Tuesday, so your coffee is never older than a week.</p>
        <div style={{ height: 160, borderRadius: 8, background: 'linear-gradient(135deg, #a16207, #451a03)' }} />
        <p>Start with a bag of 250 g. Change the grind or stop at any time.</p>
      </div>
    </div>
  );
}
