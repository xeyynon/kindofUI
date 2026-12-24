import { AnswersTable } from './kindofui/react/emptyreason';

export default function App() {
  return (
    <AnswersTable caption="Food allergies, class trip" columns={['Name', 'Allergy']}
      rows={[
        { name: 'Aarav', answer: { value: 'Peanuts' } },
        { name: 'Meera', answer: { none: true } },
        { name: 'Kabir', answer: { unknown: 'The form is not back.' } },
        { name: 'Mr Rao, driver', answer: { notApplicable: 'He eats at home.' } }
      ]} />
  );
}
