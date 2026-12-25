import { TimePicker } from './kindofui/react/timepicker';

export default function App() {
  return <TimePicker label="When do you bring the bike?" hint="We are open from 08:00 to 18:00." from="08:00" to="18:00" defaultValue="09:30" required message={time => `See you at ${time}.`}
    texts={{ outside: (time, from, to) => `We are closed at ${time}. Choose a time from ${from} to ${to}.` }} />;
}
