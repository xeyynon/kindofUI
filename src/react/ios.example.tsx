import { LinkRow, SettingsGroup, SettingsScreen, SwitchRow } from './kindofui/react/ios';

export default function App() {
  return (
    <SettingsScreen title="Settings">
      <SettingsGroup>
        <SwitchRow icon="✈" iconColor="#ff9500" title="Airplane Mode" />
        <LinkRow icon="≋" iconColor="#007aff" title="Wi‑Fi" value="Home_5G" href="#wifi" />
        <LinkRow icon="◉" iconColor="#34c759" title="Mobile Data" href="#data" />
      </SettingsGroup>
      <SettingsGroup><LinkRow icon="◔" iconColor="#ff3b30" title="Notifications" href="#notifications" /></SettingsGroup>
    </SettingsScreen>
  );
}
