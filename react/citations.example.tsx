import { useState } from 'react';
import { Cite, CitedAnswer, WrongClaim } from './kindofui/react/citations';

const sources = [
  { title: 'Q3 2026 results deck', address: 'acme-example.com/investors/q3.pdf', quote: 'Page 4: revenue up 18% year on year.' },
  { title: 'Investor call transcript', address: 'acme-example.com/investors/call', quote: '"Subscriptions were about a third of new revenue."' },
  { title: 'Letter from the CFO', address: 'acme-example.com/blog/cfo-letter', quote: '"We expect growth to slow next quarter as the festive season ends."' }
];

export default function App() {
  const [fixed, setFixed] = useState(false);

  return (
    <CitedAnswer title="Example answer with sources" sources={sources}
      check={fixed ? { text: 'Corrected to match source 2.', action: { label: 'Undo', onClick: () => setFixed(false) } }
        : { text: 'Source 2 does not say "mostly". It says "a third".', wrong: true, action: { label: 'Correct the answer', onClick: () => setFixed(true) } }}>
      Acme&apos;s revenue grew 18% year on year<Cite source={1} />, driven {fixed ? 'partly' : <WrongClaim>mostly</WrongClaim>} by subscriptions<Cite source={2} />.
      The team expects growth to slow next quarter<Cite source={3} />.
    </CitedAnswer>
  );
}
