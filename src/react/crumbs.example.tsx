import { Breadcrumbs } from './kindofui/react/crumbs';

export default function App() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '#home' }, { label: 'Electronics', href: '#electronics' }, { label: 'Laptops', href: '#laptops' }, { label: 'ThinkPad X1 Carbon' }]} />
      <h2 style={{ fontSize: 20 }}>ThinkPad X1 Carbon</h2>
      <Breadcrumbs label="Where you are in the settings" look="chevron" items={[{ label: 'Account', href: '#account' }, { label: 'Settings', href: '#settings' }, { label: 'Privacy' }]} />
    </>
  );
}
