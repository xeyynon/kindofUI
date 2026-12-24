import { useState } from 'react';
import { PricingTable } from './kindofui/react/pricing';
import type { Plan } from './kindofui/react/pricing';

const plans: Plan[] = [
  { id: 'free', name: 'Free', price: { monthly: '₹0', yearly: '₹0' }, note: { monthly: '/ month', yearly: '/ month' }, text: '1 project', action: 'Start' },
  { id: 'pro', name: 'Pro', price: { monthly: '₹499', yearly: '₹399' }, note: { monthly: '/ month', yearly: '/ month, ₹4,788 a year' }, text: 'Unlimited projects', action: 'Upgrade', badge: 'Most popular' },
  { id: 'team', name: 'Team', price: { monthly: '₹1,299', yearly: '₹1,039' }, note: { monthly: '/ month', yearly: '/ month, ₹12,468 a year' }, text: '10 seats, SSO', action: 'Contact' }
];

export default function App() {
  const [chosen, setChosen] = useState('');

  return (
    <>
      <PricingTable plans={plans} yearlyLabel={<>Yearly <em>−20%</em></>} onChoose={(plan, billing) => setChosen(`${plan.id}, ${billing}`)} />
      <p role="status">{chosen && `Chosen: ${chosen}`}</p>
    </>
  );
}
