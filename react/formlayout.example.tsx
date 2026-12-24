import { FormLayout } from './kindofui/react/formlayout';

const need = (what: string) => (text: string) => text ? undefined : `Enter ${what}.`;

export default function App() {
  return (
    <FormLayout submitLabel="Save address"
      onSubmit={async () => { await new Promise(r => setTimeout(r, 900)); return 'Address saved.'; /* save the values on your server here */ }}
      groups={[
        { title: 'Where to deliver', fields: [
          { name: 'street', label: 'Street and house number', defaultValue: '14 Lake View Road', autoComplete: 'street-address', check: need('the street and house number') },
          [
            { name: 'pin', label: 'PIN code', defaultValue: '5600', inputMode: 'numeric', autoComplete: 'postal-code', width: 92, check: t => /^\d{6}$/.test(t.replace(/\s/g, '')) ? undefined : 'Enter 6 digits.' },
            { name: 'town', label: 'Town or city', defaultValue: 'Bengaluru', autoComplete: 'address-level2', check: need('the town or city') }
          ]
        ] },
        { title: 'Who receives it', fields: [
          { name: 'person', label: 'Full name', autoComplete: 'name', check: need('the full name') },
          { name: 'note', label: 'Note for the driver (optional)' }
        ] }
      ]} />
  );
}
