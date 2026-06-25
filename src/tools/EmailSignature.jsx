import { useMemo, useState } from 'react';

const initial = {
  fullName: 'Siyabonga Mabuza',
  jobTitle: 'Computer Science Student',
  company: 'Toolrift Labs',
  phone: '+268 0000 0000',
  email: 'hello@example.com',
  website: 'https://example.com',
  linkedin: 'https://linkedin.com/in/example',
  accent: '#7c3aed',
  template: 'horizontal'
};

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function makeSignatureHtml(data) {
  const name = escapeHtml(data.fullName);
  const role = escapeHtml(data.jobTitle);
  const company = escapeHtml(data.company);
  const phone = escapeHtml(data.phone);
  const email = escapeHtml(data.email);
  const website = escapeHtml(data.website);
  const linkedin = escapeHtml(data.linkedin);
  const accent = escapeHtml(data.accent);

  if (data.template === 'stacked') {
    return `<table cellpadding="0" cellspacing="0" role="presentation" style="font-family:Arial,sans-serif;color:#111827;line-height:1.4;max-width:520px;">
  <tr><td style="font-size:20px;font-weight:700;color:${accent};padding-bottom:4px;">${name}</td></tr>
  <tr><td style="font-size:14px;color:#374151;padding-bottom:10px;">${role}${company ? ` · ${company}` : ''}</td></tr>
  <tr><td style="border-top:2px solid ${accent};padding-top:10px;font-size:13px;color:#4b5563;">
    ${phone ? `Phone: ${phone}<br>` : ''}
    ${email ? `Email: <a href="mailto:${email}" style="color:${accent};text-decoration:none;">${email}</a><br>` : ''}
    ${website ? `Website: <a href="${website}" style="color:${accent};text-decoration:none;">${website}</a><br>` : ''}
    ${linkedin ? `LinkedIn: <a href="${linkedin}" style="color:${accent};text-decoration:none;">${linkedin}</a>` : ''}
  </td></tr>
</table>`;
  }

  return `<table cellpadding="0" cellspacing="0" role="presentation" style="font-family:Arial,sans-serif;color:#111827;line-height:1.4;max-width:620px;">
  <tr>
    <td style="width:10px;background:${accent};border-radius:10px;"></td>
    <td style="padding-left:14px;">
      <table cellpadding="0" cellspacing="0" role="presentation">
        <tr><td style="font-size:20px;font-weight:700;color:#111827;">${name}</td></tr>
        <tr><td style="font-size:14px;color:#4b5563;padding-bottom:8px;">${role}${company ? ` · ${company}` : ''}</td></tr>
        <tr><td style="font-size:13px;color:#4b5563;">
          ${phone ? `${phone} &nbsp;|&nbsp; ` : ''}${email ? `<a href="mailto:${email}" style="color:${accent};text-decoration:none;">${email}</a>` : ''}
        </td></tr>
        <tr><td style="font-size:13px;color:#4b5563;">
          ${website ? `<a href="${website}" style="color:${accent};text-decoration:none;">${website}</a>` : ''}${website && linkedin ? ' &nbsp;|&nbsp; ' : ''}${linkedin ? `<a href="${linkedin}" style="color:${accent};text-decoration:none;">LinkedIn</a>` : ''}
        </td></tr>
      </table>
    </td>
  </tr>
</table>`;
}

function makePlainText(data) {
  return [
    data.fullName,
    [data.jobTitle, data.company].filter(Boolean).join(' · '),
    data.phone,
    data.email,
    data.website,
    data.linkedin
  ].filter(Boolean).join('\n');
}

export default function EmailSignature() {
  const [form, setForm] = useState(initial);
  const [copied, setCopied] = useState('');

  const html = useMemo(() => makeSignatureHtml(form), [form]);
  const plain = useMemo(() => makePlainText(form), [form]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied('Clipboard unavailable');
    }
  };

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Signature details</h2>
        <div className="form-grid">
          {[
            ['fullName', 'Full Name', 'text'],
            ['jobTitle', 'Job Title', 'text'],
            ['company', 'Company', 'text'],
            ['phone', 'Phone', 'tel'],
            ['email', 'Email', 'email'],
            ['website', 'Website URL', 'url'],
            ['linkedin', 'LinkedIn URL', 'url']
          ].map(([field, label, type]) => (
            <div className="field" key={field}>
              <label htmlFor={field}>{label}</label>
              <input id={field} type={type} value={form[field]} onChange={(event) => update(field, event.target.value)} />
            </div>
          ))}
          <div className="two-col">
            <div className="field">
              <label htmlFor="accent">Accent color</label>
              <input id="accent" type="color" value={form.accent} onChange={(event) => update('accent', event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="template">Template</label>
              <select id="template" value={form.template} onChange={(event) => update('template', event.target.value)}>
                <option value="horizontal">Horizontal</option>
                <option value="stacked">Stacked</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="panel glass-card">
        <h2>Live preview</h2>
        <div className="signature-preview" dangerouslySetInnerHTML={{ __html: html }} />
        <div className="action-row" style={{ marginTop: '1rem' }}>
          <button className="btn primary" type="button" onClick={() => copy(html, 'HTML copied')}>Copy HTML</button>
          <button className="btn ghost" type="button" onClick={() => copy(plain, 'Plain text copied')}>Copy Plain Text</button>
          {copied && <span className="badge green">{copied}</span>}
        </div>
        <h3 style={{ marginTop: '1rem' }}>Raw HTML</h3>
        <pre className="code-box">{html}</pre>
      </section>
    </div>
  );
}
