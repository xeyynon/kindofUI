import { useState } from 'react';
import { TagInput } from './kindofui/react/taginput';

export default function App() {
  const [skills, setSkills] = useState(['Figma', 'User research', 'CSS']);

  return (
    <TagInput label="Skills" placeholder="Add a skill" value={skills} onValueChange={setSkills}
      hint="Press Enter or comma to add. Press Backspace to remove the last one." />
  );
}
