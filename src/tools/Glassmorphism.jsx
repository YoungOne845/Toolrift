import { useMemo, useState } from 'react';

const scenes = {
  Violet: 'radial-gradient(circle at 20% 20%, #7c3aed, transparent 30%), radial-gradient(circle at 80% 70%, #ec4899, transparent 30%), linear-gradient(135deg, #0f1020, #1e1b4b)',
  Ocean: 'radial-gradient(circle at 20% 20%, #06b6d4, transparent 30%), radial-gradient(circle at 80% 70%, #2563eb, transparent 30%), linear-gradient(135deg, #07111f, #172554)',
  Sunset: 'radial-gradient(circle at 20% 20%, #f97316, transparent 30%), radial-gradient(circle at 80% 70%, #db2777, transparent 30%), linear-gradient(135deg, #1f0a12, #431407)',
  Forest: 'radial-gradient(circle at 20% 20%, #22c55e, transparent 30%), radial-gradient(circle at 80% 70%, #14b8a6, transparent 30%), linear-gradient(135deg, #052e16, #0f172a)'
};

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`;
}

export default function Glassmorphism() {
  const [settings, setSettings] = useState({
    blur: 12,
    opacity: 0.08,
    radius: 24,
    borderOpacity: 0.16,
    shadowBlur: 38,
    shadowOpacity: 0.28,
    tint: '#ffffff',
    border: '#ffffff',
    shadow: '#000000',
    scene: 'Violet'
  });

  const css = useMemo(() => {
    return `.glass-card {
  background: rgba(${hexToRgb(settings.tint)}, ${settings.opacity});
  backdrop-filter: blur(${settings.blur}px);
  -webkit-backdrop-filter: blur(${settings.blur}px);
  border: 1px solid rgba(${hexToRgb(settings.border)}, ${settings.borderOpacity});
  border-radius: ${settings.radius}px;
  box-shadow: 0 20px ${settings.shadowBlur}px rgba(${hexToRgb(settings.shadow)}, ${settings.shadowOpacity});
}`;
  }, [settings]);

  const tailwind = useMemo(() => `bg-white/${Math.round(settings.opacity * 100)} backdrop-blur${settings.blur >= 20 ? '-2xl' : settings.blur >= 12 ? '-xl' : settings.blur >= 6 ? '-md' : '-sm'} rounded-${settings.radius >= 32 ? '3xl' : settings.radius >= 20 ? '2xl' : 'xl'} border border-white/${Math.round(settings.borderOpacity * 100)} shadow-xl`, [settings]);

  const style = {
    background: `rgba(${hexToRgb(settings.tint)}, ${settings.opacity})`,
    backdropFilter: `blur(${settings.blur}px)`,
    WebkitBackdropFilter: `blur(${settings.blur}px)`,
    border: `1px solid rgba(${hexToRgb(settings.border)}, ${settings.borderOpacity})`,
    borderRadius: `${settings.radius}px`,
    boxShadow: `0 20px ${settings.shadowBlur}px rgba(${hexToRgb(settings.shadow)}, ${settings.shadowOpacity})`,
    padding: '2rem',
    maxWidth: '360px'
  };

  const update = (field, value) => setSettings((current) => ({ ...current, [field]: value }));
  const copy = (text) => navigator.clipboard.writeText(text);

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Controls</h2>
        <div className="form-grid">
          {[
            ['blur', 'Background blur', 0, 30, 1],
            ['opacity', 'Opacity', 0, 1, 0.01],
            ['radius', 'Border radius', 0, 40, 1],
            ['borderOpacity', 'Border opacity', 0, 1, 0.01],
            ['shadowBlur', 'Shadow blur', 0, 60, 1],
            ['shadowOpacity', 'Shadow opacity', 0, 1, 0.01]
          ].map(([field, label, min, max, step]) => (
            <div className="field" key={field}>
              <label htmlFor={field}>{label}: {settings[field]}</label>
              <input id={field} type="range" min={min} max={max} step={step} value={settings[field]} onChange={(event) => update(field, Number(event.target.value))} />
            </div>
          ))}
          <div className="three-col">
            <div className="field"><label htmlFor="tint">Tint color</label><input id="tint" type="color" value={settings.tint} onChange={(event) => update('tint', event.target.value)} /></div>
            <div className="field"><label htmlFor="border">Border color</label><input id="border" type="color" value={settings.border} onChange={(event) => update('border', event.target.value)} /></div>
            <div className="field"><label htmlFor="shadow">Shadow color</label><input id="shadow" type="color" value={settings.shadow} onChange={(event) => update('shadow', event.target.value)} /></div>
          </div>
          <div className="field">
            <label htmlFor="scene">Background scene</label>
            <select id="scene" value={settings.scene} onChange={(event) => update('scene', event.target.value)}>
              {Object.keys(scenes).map((scene) => <option key={scene}>{scene}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="panel glass-card">
        <h2>Preview</h2>
        <div className="glass-preview-scene" style={{ background: scenes[settings.scene] }}>
          <div style={style}>
            <p className="eyebrow">Glass card</p>
            <h3>Electric glass UI</h3>
            <p>This card updates in real time. No sorcery, just CSS doing suspiciously expensive-looking things.</p>
          </div>
        </div>
        <div className="action-row" style={{ marginTop: '1rem' }}>
          <button className="btn primary" type="button" onClick={() => copy(css)}>Copy CSS</button>
          <button className="btn ghost" type="button" onClick={() => copy(tailwind)}>Copy as Tailwind</button>
        </div>
        <h3>CSS</h3>
        <pre className="code-box">{css}</pre>
        <h3>Approximate Tailwind classes</h3>
        <pre className="code-box">{tailwind}</pre>
      </section>
    </div>
  );
}
