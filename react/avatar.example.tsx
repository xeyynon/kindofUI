import { Avatar, AvatarStack } from './kindofui/react/avatar';

const names = ['Kavya Rao', 'Dev Menon', 'Maria Silva', 'Imran Khan', 'Asha Pillai', 'Tom Baker', 'Leela Das'];
const picture = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cpath fill='%23b9d3dc' d='M0 0h36v36H0z'/%3E%3Cpath fill='%23567a6b' d='m0 27 11-13 9 10 5-5 11 10v7H0z'/%3E%3C/svg%3E";

export default function App() {
  return (
    <>
      <p><b>Shared with {names.length} people</b></p>
      <AvatarStack people={names.map(name => ({ name }))} />
      <p><Avatar name="Kavya Rao" src={picture} /> <Avatar name="Dev Menon" /> <Avatar name="Maria Silva" src="data:image/png;base64,AAAA" tone={2} /> <Avatar /></p>
    </>
  );
}
