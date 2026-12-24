import { useState } from 'react';
import { HamburgerMenu } from './kindofui/react/hamburger';

const links = ['Home', 'Saved', 'Topics', 'Settings', 'Sign out'].map(label => ({ label, href: '#' + label.toLowerCase().replace(' ', '-') }));

export default function App() {
  const [page, setPage] = useState('#home');

  return (
    <HamburgerMenu brand="Readr" links={links} current={page} onLink={setPage}>
      <p>Page: {links.find(l => l.href === page)?.label}</p>
    </HamburgerMenu>
  );
}
