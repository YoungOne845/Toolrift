import { useMemo, useState } from 'react';

const presets = [
  { name: 'HD', width: 1280, height: 720 },
  { name: '4K', width: 3840, height: 2160 },
  { name: 'Instagram Square', width: 1080, height: 1080 },
  { name: 'Instagram Story', width: 1080, height: 1920 },
  { name: 'YouTube Thumbnail', width: 1280, height: 720 },
  { name: 'Twitter Header', width: 1500, height: 500 }
];

function gcd(a, b) {
  const x = Math.abs(Number(a));
  const y = Math.abs(Number(b));
  if (!x || !y) return 1;
  return y === 0 ? x : gcd(y, x % y);
}

export default function AspectRatio() {
  const [originalWidth, setOriginalWidth] = useState(1920);
  const [originalHeight, setOriginalHeight] = useState(1080);
  const [newWidth, setNewWidth] = useState(1280);
  const [newHeight, setNewHeight] = useState(720);

  const ratio = useMemo(() => {
    const divider = gcd(originalWidth, originalHeight);
    return divider ? `${Math.round(originalWidth / divider)}:${Math.round(originalHeight / divider)}` : '—';
  }, [originalWidth, originalHeight]);

  const scale = useMemo(() => {
    if (!originalWidth || !originalHeight) return 'Enter original dimensions';
    return `${Number(originalWidth)} × ${Number(originalHeight)} → ${Number(newWidth) || 0} × ${Number(newHeight) || 0}`;
  }, [originalWidth, originalHeight, newWidth, newHeight]);

  const updateNewWidth = (value) => {
    setNewWidth(value);
    const calculated = Number(originalWidth) && Number(originalHeight) ? Math.round((Number(value) * Number(originalHeight)) / Number(originalWidth)) : 0;
    setNewHeight(Number.isFinite(calculated) ? calculated : 0);
  };

  const updateNewHeight = (value) => {
    setNewHeight(value);
    const calculated = Number(originalWidth) && Number(originalHeight) ? Math.round((Number(value) * Number(originalWidth)) / Number(originalHeight)) : 0;
    setNewWidth(Number.isFinite(calculated) ? calculated : 0);
  };

  const applyPreset = (preset) => {
    setOriginalWidth(preset.width);
    setOriginalHeight(preset.height);
    setNewWidth(preset.width);
    setNewHeight(preset.height);
  };

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Dimensions</h2>
        <div className="form-grid">
          <div className="two-col">
            <div className="field">
              <label htmlFor="original-width">Original width</label>
              <input id="original-width" type="number" min="1" value={originalWidth} onChange={(event) => setOriginalWidth(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="original-height">Original height</label>
              <input id="original-height" type="number" min="1" value={originalHeight} onChange={(event) => setOriginalHeight(event.target.value)} />
            </div>
          </div>
          <div className="two-col">
            <div className="field">
              <label htmlFor="new-width">New width</label>
              <input id="new-width" type="number" min="1" value={newWidth} onChange={(event) => updateNewWidth(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="new-height">New height</label>
              <input id="new-height" type="number" min="1" value={newHeight} onChange={(event) => updateNewHeight(event.target.value)} />
            </div>
          </div>
        </div>

        <h3 style={{ marginTop: '1rem' }}>Presets</h3>
        <div className="category-filters">
          {presets.map((preset) => (
            <button key={preset.name} className="pill" type="button" onClick={() => applyPreset(preset)}>
              {preset.name}
            </button>
          ))}
        </div>
      </section>

      <section className="panel glass-card">
        <h2>Result</h2>
        <div className="stats-grid">
          <div className="stat-card"><span>Simplified ratio</span><strong>{ratio}</strong></div>
          <div className="stat-card"><span>Original</span><strong>{originalWidth}×{originalHeight}</strong></div>
          <div className="stat-card"><span>New size</span><strong>{newWidth}×{newHeight}</strong></div>
        </div>
        <p className="field-hint" style={{ marginTop: '1rem' }}>{scale}</p>
      </section>
    </div>
  );
}
