import { JourneyMap } from './kindofui/react/journey';

export default function App() {
  return (
    <JourneyMap label="From the ad to the second year" stages={[
      { name: 'Discover', doing: 'Sees an ad', feeling: 'Curious', mood: 67 },
      { name: 'Sign up', doing: 'Fills 9 fields', feeling: 'Annoyed', mood: 20, pain: 'Form too long', idea: 'Sign up with phone' },
      { name: 'First use', doing: 'Imports tasks', feeling: 'Delighted', mood: 80 },
      { name: 'Pay', doing: 'Enters card', feeling: 'Worried', mood: 33, pain: 'Surprise fee', idea: 'Show price early' },
      { name: 'Renew', doing: 'Gets reminder', feeling: 'Happy', mood: 77 }
    ]} />
  );
}
