import { Persona, PersonaLevel, PersonaPart } from './kindofui/react/persona';

export default function App() {
  return (
    <Persona name="Riya Kapoor, 29" about="Product manager · Bengaluru" picture="RK" quote={'"I plan my week on the metro. If it takes more than two taps, I won\'t use it."'}>
      <PersonaPart title="Goals"><ul><li>See all deadlines in one place</li><li>Share status with her lead fast</li></ul></PersonaPart>
      <PersonaPart title="Frustrations"><ul><li>Too many apps for one task</li><li>Slow, cluttered mobile screens</li></ul></PersonaPart>
      <PersonaPart title="Devices"><span>Android phone 70% · Laptop 30%</span></PersonaPart>
      <PersonaPart title="Tech comfort"><PersonaLevel label="Tech comfort" value={80} /></PersonaPart>
    </Persona>
  );
}
