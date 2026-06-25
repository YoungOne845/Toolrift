import { useMemo, useRef, useState } from 'react';
import JSZip from 'jszip';

const sizes = [16, 32, 48, 180];

function dataUrlToBlob(dataUrl) {
  const [meta, base64] = dataUrl.split(',');
  const mime = meta.match(/:(.*?);/)?.[1] || 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function makeFavicons(file) {
  const img = await loadImageFromFile(file);
  return sizes.map((size) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    const scale = Math.min(size / img.width, size / img.height);
    const width = img.width * scale;
    const height = img.height * scale;
    ctx.drawImage(img, (size - width) / 2, (size - height) / 2, width, height);
    return { size, url: canvas.toDataURL('image/png') };
  });
}

export default function FaviconGenerator() {
  const [dragging, setDragging] = useState(false);
  const [favicons, setFavicons] = useState([]);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const linkTags = useMemo(() => favicons.length ? `<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />` : '', [favicons]);

  const processFile = async (file) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/svg+xml'].includes(file.type)) {
      setError('Please upload a PNG, JPG, or SVG image.');
      return;
    }
    try {
      setError('');
      setFileName(file.name);
      const generated = await makeFavicons(file);
      setFavicons(generated);
    } catch {
      setError('Could not generate favicons from this image. Try another file.');
    }
  };

  const downloadOne = (item) => {
    const a = document.createElement('a');
    a.href = item.url;
    a.download = item.size === 180 ? 'apple-touch-icon.png' : `favicon-${item.size}x${item.size}.png`;
    a.click();
  };

  const downloadZip = async () => {
    const zip = new JSZip();
    favicons.forEach((item) => {
      const name = item.size === 180 ? 'apple-touch-icon.png' : `favicon-${item.size}x${item.size}.png`;
      zip.file(name, dataUrlToBlob(item.url));
    });
    zip.file('favicon-link-tags.html', linkTags);
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'toolrift-favicons.zip';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="form-grid">
      <section className="panel glass-card">
        <h2>Upload source image</h2>
        <div
          className={`drop-zone ${dragging ? 'dragging' : ''}`}
          onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => { event.preventDefault(); setDragging(false); processFile(event.dataTransfer.files[0]); }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex="0"
          onKeyDown={(event) => { if (event.key === 'Enter') inputRef.current?.click(); }}
        >
          <div>
            <h3>Drag and drop an image here</h3>
            <p className="field-hint">or click to upload a PNG, JPG, or SVG</p>
            {fileName && <p><span className="badge green">Loaded: {fileName}</span></p>}
            {error && <p><span className="badge red">{error}</span></p>}
          </div>
          <input ref={inputRef} className="sr-only" type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={(event) => processFile(event.target.files[0])} />
        </div>
      </section>

      {favicons.length > 0 && (
        <section className="panel glass-card">
          <div className="inline-actions" style={{ justifyContent: 'space-between' }}>
            <h2>Generated favicons</h2>
            <button className="btn primary" type="button" onClick={downloadZip}>Download all .zip</button>
          </div>
          <div className="preview-grid">
            {favicons.map((item) => (
              <div className="preview-tile" key={item.size}>
                <img src={item.url} width={Math.min(item.size, 96)} height={Math.min(item.size, 96)} alt={`${item.size} by ${item.size} favicon preview`} />
                <strong>{item.size}×{item.size}</strong>
                <button className="btn ghost" type="button" onClick={() => downloadOne(item)}>Download PNG</button>
              </div>
            ))}
          </div>
          <h3>HTML link tags</h3>
          <pre className="code-box">{linkTags}</pre>
        </section>
      )}
    </div>
  );
}
