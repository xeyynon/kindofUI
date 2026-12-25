import { Autocomplete } from './kindofui/react/autocomplete';

const cities = [
  { value: 'Bengaluru', note: 'Karnataka' }, { value: 'Bhopal', note: 'Madhya Pradesh' }, { value: 'Bareilly', note: 'Uttar Pradesh' },
  { value: 'Bathinda', note: 'Punjab' }, { value: 'Chennai', note: 'Tamil Nadu' }, { value: 'Hyderabad', note: 'Telangana' },
  { value: 'Mumbai', note: 'Maharashtra' }, { value: 'Pune', note: 'Maharashtra' }, { value: 'Vadodara', note: 'Gujarat' }
];

export default function App() {
  return (
    <Autocomplete label="Deliver to city" name="city" options={cities} defaultValue="Ba"
      countText={n => n === 1 ? '1 city found' : `${n} cities found`} empty="No city found. Check the spelling." hint="Type to search · ↑ ↓ to move · Enter to pick" />
  );
}
