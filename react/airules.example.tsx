import { useState } from 'react';
import { CustomInstructions } from './kindofui/react/airules';

// Your model reads the instructions. This example knows two of them: "short" and "grams".
const answer = (short: boolean, grams: boolean) => {
  const heat = grams ? '200 °C' : '400 °F';
  return short ? `Bake it at ${heat} for 50 minutes.` : `Heat the oven to ${heat}. Wash and prick a ${grams ? '250 gram' : '9 ounce'} potato. Bake it for 50 minutes.`;
};

export default function App() {
  const [text, setText] = useState('Give short answers. Use grams and Celsius.');
  const [used, setUsed] = useState(true);
  const [rule, setRule] = useState<'none' | 'conflict' | 'project'>('conflict');
  const [note, setNote] = useState('');
  const long = rule !== 'none';

  return (
    <CustomInstructions text={text} used={used} conflict={rule === 'conflict'}
      note={rule === 'conflict' ? 'The project rule won. It says "explain each step", but you say "short answers".' : note}
      onSave={t => { setText(t); setRule('none'); setNote(used ? 'Saved. This answer uses the new text.' : 'Saved. The switch is off, so this answer does not use the text.'); }}
      onUsedChange={u => { setUsed(u); setRule('none'); setNote(u ? 'Written with your instructions.' : 'Off. This answer does not use your instructions. The text is still here.'); }}
      onUseMine={() => { setRule('none'); setNote('Your rule is used in this chat. The project rule stays for other chats.'); }}
      onKeepOther={() => { setRule('project'); setNote('The project rule stays. Your rules are used outside this project.'); }}>
      <p className="q">How do I bake a potato?</p>
      <p className="an">{answer(!long && used && /\bshort/i.test(text), long || (used && /gram|celsius/i.test(text)))}</p>
    </CustomInstructions>
  );
}
