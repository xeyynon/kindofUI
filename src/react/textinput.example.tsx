import { TextInput } from './kindofui/react/textinput';
import type { TextCheck } from './kindofui/react/textinput';

const used = ['meera', 'pottery', 'shop'];

// Ask your server here. This one answers from a fixed list.
const checkAddress = async (text: string): Promise<TextCheck> => {
  if (!text) return { ok: false, message: 'Enter an address for your page.' };
  if (!/^[a-z0-9-]+$/.test(text)) return { ok: false, message: 'Use only small letters, numbers and hyphens.' };
  await new Promise(r => setTimeout(r, 700));
  return used.includes(text) ? { ok: false, message: `${text} is taken. ${text}-studio is free.`, note: 'This address is not free yet.' } : { ok: true, message: 'This address is free.' };
};

export default function App() {
  return (
    <div style={{ display: 'grid', gap: 7 }}>
      <TextInput label="Shop name" defaultValue="Meera and Daughters Handmade Pottery Studio, Mysuru" check={t => t.trim() ? { ok: true } : { ok: false, message: 'Enter a shop name.' }} />
      <TextInput label="Page address" prefix="shops.example/" defaultValue="meera" autoCapitalize="none" spellCheck={false} check={checkAddress} />
      <TextInput label="Owner email" type="email" defaultValue="meera@potters.example" readOnly help="Only the owner can change this." />
    </div>
  );
}
