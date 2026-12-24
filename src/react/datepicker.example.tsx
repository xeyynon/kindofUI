import { DatePicker, longDate } from './kindofui/react/datepicker';

const today = new Date();
const yearFromNow = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());

function refuse(date: Date) {
  if (date <= today) return 'Choose a day after today.';
  if (date > yearFromNow) return 'Choose a day in the next 12 months.';
  if (date.getDay() === 0) return 'We do not work on Sundays. Choose another day.';
  return undefined;
}

export default function App() {
  return (
    <DatePicker label="Date of the boiler visit" name="visit" refuse={refuse} hint="Day, month and year. We do not work on Sundays."
      message={date => `We will come on ${longDate(date)}.`} />
  );
}
