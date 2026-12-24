import { useId, useRef } from 'react';
import { TableOfContents } from './kindofui/react/toc';

const parts = [
  ['install', 'Install', 'Run npm install brewkit in your project folder. Node 20 or later is required. The installer adds a config file with sensible defaults, so most projects work straight away.'],
  ['configure', 'Configure', 'Open the config file and set your API key and region. Most teams only change the region and the output folder. Every option is listed in the reference, with its default value and an example.'],
  ['deploy', 'Deploy', 'Run brewkit deploy to build and upload your site. The first deploy takes about a minute. Later deploys only upload files that changed, so they usually finish in a few seconds.'],
  ['trouble', 'Troubleshoot', 'If a deploy fails, run brewkit doctor. It checks your Node version, API key and network, and prints the fix for each problem it finds.']
] as const;

export default function App() {
  const id = useId();
  const text = useRef<HTMLDivElement>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '118px 1fr', fontSize: 12 }}>
      <TableOfContents title="On this page" box={text} sections={parts.map(([key, label]) => ({ id: `${id}-${key}`, label }))} />
      <div ref={text} role="region" aria-label="Article" tabIndex={0} style={{ height: 260, overflowY: 'auto', padding: '14px 14px 160px' }}>
        {parts.map(([key, label, words]) => <section key={key}><h3 id={`${id}-${key}`} style={{ margin: '0 0 6px', fontSize: 15 }}>{label}</h3><p style={{ margin: '0 0 18px' }}>{words}</p></section>)}
      </div>
    </div>
  );
}
