import { useState } from 'react';
import { CompareAnswers } from './kindofui/react/compareanswers';

// Two models write the answers. These are fixed texts.
const long = 'Sorry, the lift is broken. The stairs are on your left. Need help? Ask at the front desk.';

export default function App() {
  const [broken, setBroken] = useState(false);

  return (
    <>
      <p>Write a sign for the broken lift</p>
      <CompareAnswers onChoose={() => { /* the chat goes on with this answer */ }} onFinish={() => setBroken(false)} onAgain={() => setBroken(true)}
        answers={[
          { id: 'fast', model: 'Fast', text: 'The lift is out of order. Please use the stairs. It works again on Tuesday.' },
          { id: 'careful', model: 'Careful', text: broken ? long.slice(0, 45) : long, broken }
        ]} />
    </>
  );
}
