import { SettingsGroup, SettingsRow, Toggle } from './kindofui/react/settings';

const save = (what: string, value: string | boolean) => { console.info(what, value); }; // your request

export default function App() {
  return (
    <>
      <SettingsGroup title="Notifications">
        <SettingsRow label="Email digest" note="A summary every Monday"><Toggle label="Email digest" defaultPressed onPressedChange={on => save('digest', on)} /></SettingsRow>
        <SettingsRow label="Push notifications" note="Mentions and replies only"><Toggle label="Push notifications" onPressedChange={on => save('push', on)} /></SettingsRow>
        <SettingsRow label="Language">
          <select aria-label="Language" onChange={e => save('language', e.target.value)}><option>English</option><option>हिन्दी</option><option>தமிழ்</option><option>বাংলা</option></select>
        </SettingsRow>
      </SettingsGroup>
      <br />
      <SettingsGroup title="Danger zone" danger>
        <SettingsRow label="Delete account" note="This can't be undone"><button type="button" className="del" onClick={() => { /* ask first */ }}>Delete</button></SettingsRow>
      </SettingsGroup>
    </>
  );
}
