import { FluentCard, FluentPage, FluentSwitch } from './kindofui/react/fluent';

const links = [{ label: '⌂ Home', href: '#home' }, { label: '▭ System', href: '#system' }, { label: '✱ Bluetooth', href: '#bluetooth' }, { label: '◐ Personalisation', href: '#look' }, { label: '☰ Apps', href: '#apps' }];

export default function App() {
  return (
    <FluentPage title="Display" links={links} current="#system">
      <FluentCard title="Brightness"><input type="range" aria-label="Brightness" defaultValue={70} /></FluentCard>
      <FluentCard title="Night light" text="Warmer colours at night"><FluentSwitch label="Night light" defaultOn /></FluentCard>
      <FluentCard title="HDR" text="Brighter, more vivid video"><FluentSwitch label="HDR" /></FluentCard>
    </FluentPage>
  );
}
