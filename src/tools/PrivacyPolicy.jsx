import { useMemo, useState } from 'react';

const dataOptions = ['Name', 'Email', 'Cookies', 'Analytics', 'Payments', 'Location'];

function today() {
  return new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

function generatePrivacy(form) {
  const data = form.dataTypes.length ? form.dataTypes.join(', ') : 'minimal account and usage information';
  const jurisdiction = form.jurisdiction;
  return `${form.company || 'Your Company'} Privacy Policy
Effective date: ${today()}

1. Overview
${form.company || 'Your Company'} operates ${form.website || 'our website or application'}. This Privacy Policy explains how we collect, use, store, and protect information when people use our services.

2. Information We Collect
Depending on how users interact with the service, we may collect: ${data}. We only collect information that is reasonably necessary to provide, secure, improve, and support the service.

3. How We Use Information
We use collected information to provide core functionality, communicate with users, maintain security, process requested transactions, understand product performance, and comply with applicable legal obligations.

4. Cookies and Analytics
If cookies or analytics are enabled, they may be used to remember preferences, measure traffic, diagnose issues, and improve user experience. Users may control cookies through their browser settings.

5. Payments
If payment information is collected, payment processing should be handled by a secure payment provider. We do not intentionally store full card numbers in the application unless explicitly stated and protected by appropriate security controls.

6. Data Sharing
We do not sell personal information. We may share limited information with service providers, legal authorities when required, or parties involved in security, compliance, or business operations.

7. Data Retention
We retain information only for as long as necessary for the purposes described in this policy, unless a longer retention period is required by law.

8. Security
We use reasonable administrative, technical, and organizational safeguards to protect information. No system is perfectly secure, but we work to reduce risk and respond responsibly to security concerns.

9. User Rights
${jurisdiction === 'GDPR' ? 'Users in regions covered by GDPR may request access, correction, deletion, portability, restriction of processing, or objection to certain processing activities.' : jurisdiction === 'CCPA' ? 'California users may have rights to know, access, delete, correct, and opt out of certain sharing of personal information under CCPA/CPRA.' : 'Users may contact us to request access, correction, or deletion of their personal information where applicable.'}

10. Children
The service is not intended for children below the minimum age required by applicable law. We do not knowingly collect information from children without appropriate consent.

11. Changes to This Policy
We may update this Privacy Policy from time to time. Continued use of the service after changes become effective means users accept the revised policy.

12. Contact
Questions about this policy can be sent to ${form.email || 'privacy@example.com'}.

Note: This generated policy is a practical starting point and should be reviewed by a qualified legal professional before public use.`;
}

function generateTerms(form) {
  return `${form.company || 'Your Company'} Terms of Service
Effective date: ${today()}

1. Acceptance
By using ${form.website || 'our service'}, users agree to these Terms of Service. If a user does not agree, they should not use the service.

2. Use of the Service
Users agree to use the service lawfully, responsibly, and without attempting to disrupt, reverse engineer, abuse, or compromise the service or other users.

3. Accounts and Accuracy
Where accounts are available, users are responsible for maintaining accurate information and keeping their credentials secure.

4. Intellectual Property
The service, branding, content, design, and software remain the property of ${form.company || 'Your Company'} or its licensors unless otherwise stated.

5. User Content
Users retain ownership of content they submit, but grant us the limited rights needed to operate, display, store, and improve the service.

6. Disclaimers
The service is provided on an "as is" and "as available" basis. We do not guarantee uninterrupted access, perfect accuracy, or fitness for every purpose.

7. Limitation of Liability
To the maximum extent permitted by law, ${form.company || 'Your Company'} is not liable for indirect, incidental, consequential, or punitive damages arising from use of the service.

8. Termination
We may suspend or terminate access if users violate these terms, create risk, or misuse the service.

9. Governing Rules
These terms are interpreted according to applicable laws and the selected compliance context: ${form.jurisdiction}.

10. Contact
Questions about these terms can be sent to ${form.email || 'support@example.com'}.

Note: This generated document is a practical starting point and should be reviewed by a qualified legal professional before public use.`;
}

export default function PrivacyPolicy() {
  const [tab, setTab] = useState('privacy');
  const [form, setForm] = useState({
    company: 'Toolrift Labs',
    website: 'https://toolrift.example',
    email: 'privacy@toolrift.example',
    jurisdiction: 'General',
    dataTypes: ['Name', 'Email', 'Cookies', 'Analytics']
  });
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => tab === 'privacy' ? generatePrivacy(form) : generateTerms(form), [form, tab]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const toggleData = (type) => setForm((current) => ({
    ...current,
    dataTypes: current.dataTypes.includes(type) ? current.dataTypes.filter((item) => item !== type) : [...current.dataTypes, type]
  }));

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const download = () => {
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tab === 'privacy' ? 'privacy-policy' : 'terms-of-service'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Document details</h2>
        <div className="form-grid">
          <div className="field"><label htmlFor="company">Company/App name</label><input id="company" value={form.company} onChange={(event) => update('company', event.target.value)} /></div>
          <div className="field"><label htmlFor="website">Website URL</label><input id="website" type="url" value={form.website} onChange={(event) => update('website', event.target.value)} /></div>
          <div className="field"><label htmlFor="contact-email">Contact email</label><input id="contact-email" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} /></div>
          <div className="field">
            <label htmlFor="jurisdiction">Jurisdiction</label>
            <select id="jurisdiction" value={form.jurisdiction} onChange={(event) => update('jurisdiction', event.target.value)}>
              <option>General</option>
              <option>GDPR</option>
              <option>CCPA</option>
            </select>
          </div>
          <fieldset className="field" style={{ border: 0, padding: 0 }}>
            <legend className="field label">Data types collected</legend>
            <div className="checkbox-grid">
              {dataOptions.map((type) => (
                <label key={type} className="checkbox-row">
                  <input type="checkbox" checked={form.dataTypes.includes(type)} onChange={() => toggleData(type)} />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section className="panel glass-card">
        <div className="inline-actions print-hide" style={{ justifyContent: 'space-between' }}>
          <div className="inline-actions" role="tablist" aria-label="Document type">
            <button className={`pill ${tab === 'privacy' ? 'active' : ''}`} type="button" onClick={() => setTab('privacy')}>Privacy Policy</button>
            <button className={`pill ${tab === 'terms' ? 'active' : ''}`} type="button" onClick={() => setTab('terms')}>Terms of Service</button>
          </div>
          <div className="inline-actions">
            <button className="btn primary" type="button" onClick={copy}>Copy Text</button>
            <button className="btn ghost" type="button" onClick={download}>Download .txt</button>
          </div>
        </div>
        {copied && <p><span className="badge green">Copied</span></p>}
        <pre className="policy-output" style={{ marginTop: '1rem' }}>{output}</pre>
      </section>
    </div>
  );
}
