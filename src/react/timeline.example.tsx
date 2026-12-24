import { Timeline } from './kindofui/react/timeline';

export default function App() {
  return (
    <Timeline current={3} steps={[
      { title: 'Order placed', detail: 'Mon 3 Nov, 10:14 AM' },
      { title: 'Packed at warehouse', detail: 'Mon 3 Nov, 6:40 PM' },
      { title: 'Shipped', detail: 'Tue 4 Nov, 9:05 AM · Tracking 7731 0042' },
      { title: 'Out for delivery', detail: 'Today, 8:12 AM' },
      { title: 'Delivered', detail: 'Expected by 7 PM' }
    ]} />
  );
}
