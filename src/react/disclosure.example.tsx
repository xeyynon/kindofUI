import { Disclosure } from './kindofui/react/disclosure';

export default function App() {
  return (
    <form>
      <p><label>Project name <input name="project" defaultValue="Q4 launch site" /></label></p>
      <p><label>Visibility <select name="visibility"><option>Private</option><option>Team</option><option>Public</option></select></label></p>
      <Disclosure summary="Advanced settings">
        <p><label>Region <select name="region"><option>Mumbai</option><option>Singapore</option></select></label></p>
        <p><label>Node version <select name="node"><option>22</option><option>20</option></select></label></p>
        <label><input type="checkbox" name="cache" defaultChecked /> Enable build cache</label>
      </Disclosure>
    </form>
  );
}
