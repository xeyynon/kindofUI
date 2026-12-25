import { Splitter } from './kindofui/react/splitter';

const widths = [{ label: 'Hide', size: 0 }, { label: 'Narrow', size: 25 }, { label: 'Medium', size: 40 }, { label: 'Wide', size: 60 }];

export default function App() {
  return (
    <Splitter labels={['Chapters', 'Chapter 2']} presets={widths} texts={{ presets: 'Width of the chapter list' }}
      first={<><b>Chapters</b><ul><li>1. The river in winter</li><li aria-current="true">2. A boat with no name</li><li>3. Two letters from Kochi</li><li>4. The flood</li></ul></>}
      second={<><b>2. A boat with no name</b><p>The boat lay under the mango tree for three summers. My uncle painted it each April and never put it in the water.</p><p>“It needs a name first,” he said, when we asked him.</p></>} />
  );
}
