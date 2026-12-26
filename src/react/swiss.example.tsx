import { SwissPoster } from './kindofui/react/swiss';

export default function App() {
  return (
    <SwissPoster lang="de" mark="Nº 47 · Zürich" title={<>Form<br />folgt<br />Funktion.</>}>
      Kunstgewerbe&shy;museum. Ausstellung vom 4. bis 28. November. Täglich geöffnet 10 bis 18 Uhr. Eintritt frei.
    </SwissPoster>
  );
}
