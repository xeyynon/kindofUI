import { CopyButton, LikeButton } from './kindofui/react/micro';

export default function App() {
  return (
    <div style={{ display: 'flex', gap: 26, alignItems: 'center' }}>
      <LikeButton label="Like" others={128} />
      <CopyButton text="https://example.com/recipes/lemon-dal">Copy link</CopyButton>
    </div>
  );
}
