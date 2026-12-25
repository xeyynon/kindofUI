import { GlossPanel, SkyScene } from './kindofui/react/frutiger';

export default function App() {
  return (
    <SkyScene>
      <GlossPanel title="Hillside House" aside="Today" label="Show" readings={[
        { id: 'sun', label: 'Sun', colors: ['#ffd23c', '#f08a00'], value: '12.4 kWh', text: 'Sun power made. Enough for 14 loads of washing.',
          icon: <><circle cx="12" cy="12" r="4.5" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" /></> },
        { id: 'water', label: 'Water', colors: ['#5fd0ff', '#0070c8'], value: '86 liters', text: 'Rain water used. That is 40 liters less than yesterday.',
          icon: <><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" /><path d="M9 14.5a3 3 0 0 0 2.5 3" /></> },
        { id: 'air', label: 'Air', colors: ['#a6e84f', '#3a9a12'], value: '21 °C', text: 'Air in the living room. A window is open.',
          icon: <><path d="M5 19C5 9 11 5 20 4c0 9-4 15-12 14" /><path d="M4 21c2-5 5-8 10-11" /></> },
      ]} />
    </SkyScene>
  );
}
