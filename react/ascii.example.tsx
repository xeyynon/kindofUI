import { AsciiArt, AsciiProgress } from './kindofui/react/ascii';

const sun = String.raw`     \   |   /
   --  .---.  --
      (     )
   --  '---'  --
     /   |   \
        /\
   /\  /  \  /\
  /  \/    \/  \
 /    \     \   \ `;

export default function App() {
  return (
    <>
      <AsciiArt label="A sun over mountains">{sun}</AsciiArt>
      <AsciiProgress label="LOADING" value={62} />
    </>
  );
}
