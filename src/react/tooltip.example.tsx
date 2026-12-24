import { useState } from 'react';
import { Popover, Tooltip } from './kindofui/react/tooltip';

export default function App() {
  const [anyone, setAnyone] = useState(true);

  return (
    <div>
      <Popover label="Share ▾">
        <b>Share "Q4 plan"</b>
        <input value="docs.example.com/q4" readOnly aria-label="Share link" />
        <label><input type="checkbox" checked={anyone} onChange={e => setAnyone(e.target.checked)} /> Anyone with the link can view</label>
      </Popover>{' '}
      <Tooltip text="Bold" keys="Ctrl B"><button type="button" aria-label="Bold"><b>B</b></button></Tooltip>{' '}
      <Tooltip text="Italic" keys="Ctrl I"><button type="button" aria-label="Italic"><i>I</i></button></Tooltip>{' '}
      <Tooltip text="Insert link" keys="Ctrl K"><button type="button">Link</button></Tooltip>
    </div>
  );
}
