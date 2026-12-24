import { SnapSection, SnapSections } from './kindofui/react/fullscreen';

export default function App() {
  return (
    <SnapSections label="About the app">
      <SnapSection background="#0f172a"><b>Fast</b><span>Loads in under a second</span></SnapSection>
      <SnapSection background="#3557e0"><b>Private</b><span>Your data stays on your phone</span></SnapSection>
      <SnapSection background="#15803d"><b>Free</b><span>No ads, no trials</span></SnapSection>
      <SnapSection background="#b45309"><b>Get the app</b><span>iOS and Android</span></SnapSection>
    </SnapSections>
  );
}
