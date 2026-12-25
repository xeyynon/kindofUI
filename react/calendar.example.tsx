import { EventCalendar } from './kindofui/react/calendar';

// Rowing each Tuesday, a race on the second Saturday and repairs on the first Monday. In your app, this reads your own list.
function plans(day: Date) {
  const week = day.getDay(), date = day.getDate();
  if (week === 2) return [{ time: '18:30', name: 'Rowing practice' }];
  if (week === 6 && date > 7 && date < 15) return [{ time: '07:00', name: 'Race on Lake Moor' }, { time: '13:00', name: 'Lunch at the boat house' }];
  if (week === 1 && date < 8) return [{ time: '17:00', name: 'Boat repair, bring gloves' }];
  return [];
}

export default function App() {
  return <EventCalendar events={plans} defaultValue={new Date(2026, 0, 6)} />;
}
