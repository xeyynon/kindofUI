import { Sitemap } from './kindofui/react/ia';

const pages = (...names: string[]) => names.map(name => ({ name, href: `#${name.toLowerCase()}` }));

export default function App() {
  return (
    <Sitemap root={{ name: 'Home', href: '#home', pages: [
      { name: 'Shop', href: '#shop', pages: pages('Men', 'Women', 'Kids') },
      { name: 'Help', href: '#help', pages: pages('Orders', 'Returns', 'Contact') },
      { name: 'Account', href: '#account', pages: pages('Profile', 'Addresses', 'Wishlist') }
    ] }} />
  );
}
