import { Accordion } from './kindofui/react/accordion';

const questions = [
  { id: 'delivery', title: 'How long does delivery take?', content: '2 to 4 working days in metro cities and 5 to 7 days elsewhere.' },
  { id: 'return', title: 'Can I return an opened product?', content: "Yes, within 30 days, as long as it isn't damaged." },
  { id: 'abroad', title: 'Do you ship outside India?', content: "Not yet. We'll email you when we do." },
  { id: 'cancel', title: 'How do I cancel my subscription?', content: 'Go to Account › Subscriptions and choose Cancel. No calls needed.' }
];

export default function App() {
  return <Accordion title="Frequently asked questions" items={questions} defaultOpen={['delivery']} />;
}
