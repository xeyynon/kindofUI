import { Feature, Hero } from './kindofui/react/hero';

const links = [{ label: 'Features', href: '#features' }, { label: 'Pricing', href: '#pricing' }, { label: 'Docs', href: '#docs' }];

export default function App() {
  return (
    <Hero brand="Taskly" links={links} title="Plan your week in five minutes" text="Tasks, calendar and notes in one place."
      action={<button type="button">Start free</button>}>
      <Feature title="Smart lists"><span>Sorted by date</span></Feature>
      <Feature title="Calendar sync"><span>Both ways</span></Feature>
      <Feature title="Reminders"><span>On every device</span></Feature>
    </Hero>
  );
}
