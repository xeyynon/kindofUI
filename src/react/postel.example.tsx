import { PhoneField } from './kindofui/react/postel';

export default function App() {
  return <PhoneField label="Mobile number" name="mobile" defaultValue="+91 98765-43210" countryCode="91" digits={10} />;
}
