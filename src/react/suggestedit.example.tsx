import { SuggestedEdits } from './kindofui/react/suggestedit';

// Your model makes the changes. These are fixed changes.
export default function App() {
  return (
    <SuggestedEdits title="Note to parents" onChange={() => { /* the first value is the text now: save it here */ }}
      parts={[
        'The bus leaves at ', { id: 'time', old: '8:30', new: '9:30', why: 'This changes a fact', fact: true }, ' on Friday. ',
        { id: 'please', old: 'Children are required to bring', new: 'Please bring', why: 'Simpler words' }, ' ',
        { id: 'lunch', old: 'a lunch and also some water', new: 'lunch and water', why: 'Shorter' }, '. Call the office ',
        { id: 'if', old: 'in the event that', new: 'if', why: 'Simpler words' }, ' your child is ill.'
      ]} />
  );
}
