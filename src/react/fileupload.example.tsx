import { useRef } from 'react';
import { FileUpload } from './kindofui/react/fileupload';

export default function App() {
  const broken = useRef(false);

  // Send the file to your server here. In this example nothing leaves the device, and the first file stops half way.
  const upload = async (file: File, progress: (sent: number) => void, signal: AbortSignal) => {
    for (let part = 1; part <= 20 && !signal.aborted; part++) {
      await new Promise(r => setTimeout(r, 50));
      progress(file.size * part / 20);
      if (part === 11 && !broken.current) { broken.current = true; throw new Error('offline'); }
    }
  };

  return (
    <FileUpload title="Receipts for your claim" rules="PDF, JPG or PNG. Up to 5 MB each, 3 files at most." types={['.pdf', '.jpg', '.jpeg', '.png']} maxSize={5 * 1048576} maxFiles={3}
      upload={upload} empty="No files yet." />
  );
}
