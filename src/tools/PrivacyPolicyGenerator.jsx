import { useMemo, useState } from 'react';

const DATA_TYPES = [
  { id: 'name', label: 'Name' },
  { id: 'email', label: 'Email address' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'analytics', label: 'Analytics data' },
  { id: 'payments', label: 'Payment information' },
  { id: 'location', label: 'Location data' }
];

const JURISDICTIONS = ['General', 'GDPR', 'CCPA'];

const defaultForm = {
  company: 'Toolrift Labs',
  website: 'https://toolrift.example',
  email: 'privacy@toolrift.example',
  jurisdiction: 'General',
  dataTypes: ['name', 'email', 'cookies', 'analytics']
};

function currentDate() {
  return new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function selectedLabels(ids) {
  const labels = DATA_TYPES.filter((item) => ids.includes(item.id)).map((item) => item.label.toLowerCase());
  return labels.length > 0 ? labels.join(', ') : 'only the minimum information needed to operate the service';
}

function getJurisdictionText(jurisdiction) {
  if (jurisdiction === 'GDPR') {
    return 'If the GDPR applies, users may have rights to access, correct, delete, restrict, object to processing, withdraw consent, and request data portability.';
  }

  if (jurisdiction === 'CCPA') {
    return 'If the CCPA/CPRA applies, California residents may have rights to know, access, correct, delete, and opt out of certain sharing or sale of personal information.';
  }

  return 'Users may contact us to request access, correction, deletion, or clarification regarding their personal information where such rights are available under applicable law.';
}

function generatePrivacyPolicy(form) {
  const company = form.company.trim() || 'Your Company';
  const website = form.website.trim() || 'our website or application';
  const email = form.email.trim() || 'privacy@example.com';
  const data = selectedLabels(form.dataTypes);

  return `${company} Privacy Policy
Effective date: ${currentDate()}

1. Introduction
${company} operates ${website}. This Privacy Policy explains what information we collect, how we use it, how we protect it, and the choices users have when using our service.

2. Information We Collect
Depending on how users interact with the service, we may collect ${data}. We aim to collect only information that is reasonably necessary to provide, secure, support, and improve the service.

3. How We Use Information
We may use collected information to provide the service, create or manage user accounts, respond to support requests, send important updates, process transactions, monitor performance, prevent abuse, improve features, and comply with legal obligations.

4. Cookies and Analytics
If cookies or analytics tools are used, they may help remember preferences, understand usage patterns, diagnose technical issues, and improve user experience. Users can usually control cookies through their browser settings.

5. Payments
If payment information is collected, payments should be processed through a secure payment provider. We do not intentionally store full card numbers unless clearly stated and protected by appropriate security measures.

6. Location Data
If location data is collected, it is used only for the purpose explained in the product experience, such as personalization, local results, fraud prevention, or service availability.

7. Sharing of Information
We do not sell personal information. We may share limited information with service providers, legal authorities when required, professional advisers, security partners, or business partners only when necessary for the purposes described in this policy.

8. Data Retention
We keep information only for as long as necessary to provide the service, meet legal requirements, resolve disputes, enforce agreements, and maintain security. Retention periods may differ depending on the type of information and legal context.

9. Security
We use reasonable technical, administrative, and organizational safeguards to protect information. No online system is perfectly secure, but we work to reduce risk and respond responsibly to security concerns.

10. User Rights
${getJurisdictionText(form.jurisdiction)}

11. Children
The service is not intended for children below the minimum age required by applicable law. We do not knowingly collect personal information from children without appropriate consent.

12. International Transfers
Information may be processed in countries other than the user's country of residence. Where required, we use appropriate safeguards for international transfers.

13. Changes to This Policy
We may update this Privacy Policy from time to time. When changes are significant, we will take reasonable steps to notify users. Continued use of the service after changes become effective means users accept the updated policy.

14. Contact
Questions, requests, or concerns about this Privacy Policy can be sent to: ${email}

Legal note: This generated document is a practical starting point and should be reviewed by a qualified legal professional before public use.`;
}

function generateTermsOfService(form) {
  const company = form.company.trim() || 'Your Company';
  const website = form.website.trim() || 'our service';
  const email = form.email.trim() || 'support@example.com';

  return `${company} Terms of Service
Effective date: ${currentDate()}

1. Acceptance of Terms
By accessing or using ${website}, users agree to these Terms of Service. Users who do not agree should not use the service.

2. Use of the Service
Users agree to use the service lawfully, responsibly, and in a way that does not harm the service, other users, or third parties.

3. Accounts
Where accounts are available, users are responsible for keeping their login details secure and for activity that occurs under their account.

4. User Content
Users retain ownership of content they submit. By submitting content, users grant ${company} the limited rights needed to host, store, display, process, and operate the service.

5. Prohibited Conduct
Users may not misuse the service, attempt unauthorized access, upload malicious code, infringe intellectual property rights, harass others, or interfere with service operations.

6. Intellectual Property
The service, branding, interface, software, and content provided by ${company} are owned by ${company} or its licensors unless otherwise stated.

7. Third-Party Services
The service may link to or integrate with third-party services. ${company} is not responsible for third-party content, policies, availability, or practices.

8. Disclaimers
The service is provided on an "as is" and "as available" basis. We do not guarantee uninterrupted access, error-free operation, perfect accuracy, or suitability for every purpose.

9. Limitation of Liability
To the maximum extent permitted by law, ${company} will not be liable for indirect, incidental, consequential, special, punitive, or exemplary damages arising from use of the service.

10. Termination
We may suspend or terminate access if users violate these terms, create risk, or misuse the service.

11. Governing Context
These terms are interpreted according to applicable laws and the selected compliance context: ${form.jurisdiction}.

12. Contact
Questions about these terms can be sent to: ${email}

Legal note: This generated document is a practical starting point and should be reviewed by a qualified legal professional before public use.`;
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export default function PrivacyPolicyGenerator() {
  const [form, setForm] = useState(defaultForm);
  const [activeDoc, setActiveDoc] = useState('privacy');
  const [status, setStatus] = useState('');

  const generatedText = useMemo(() => {
    return activeDoc === 'privacy' ? generatePrivacyPolicy(form) : generateTermsOfService(form);
  }, [activeDoc, form]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const toggleDataType = (id) => {
    setForm((current) => {
      const exists = current.dataTypes.includes(id);
      return {
        ...current,
        dataTypes: exists ? current.dataTypes.filter((item) => item !== id) : [...current.dataTypes, id]
      };
    });
  };

  const handleCopy = async () => {
    try {
      await copyToClipboard(generatedText);
      setStatus('Copied to clipboard');
      setTimeout(() => setStatus(''), 1800);
    } catch (error) {
      setStatus('Copy failed. Select the text manually.');
    }
  };

  const handleDownload = () => {
    const fileName = activeDoc === 'privacy' ? 'privacy-policy.txt' : 'terms-of-service.txt';
    const blob = new Blob([generatedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    setForm(defaultForm);
    setActiveDoc('privacy');
    setStatus('Form reset');
    setTimeout(() => setStatus(''), 1400);
  };

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Document details</h2>
        <p className="muted">Fill in the basics, choose the data types collected, then copy or download the generated document.</p>

        <div className="form-grid" style={{ marginTop: '1rem' }}>
          <div className="field">
            <label htmlFor="policy-company">Company/App name</label>
            <input
              id="policy-company"
              type="text"
              value={form.company}
              onChange={(event) => updateField('company', event.target.value)}
              placeholder="Example: Acme App"
            />
          </div>

          <div className="field">
            <label htmlFor="policy-website">Website URL</label>
            <input
              id="policy-website"
              type="url"
              value={form.website}
              onChange={(event) => updateField('website', event.target.value)}
              placeholder="https://example.com"
            />
          </div>

          <div className="field">
            <label htmlFor="policy-email">Contact email</label>
            <input
              id="policy-email"
              type="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="privacy@example.com"
            />
          </div>

          <div className="field">
            <label htmlFor="policy-jurisdiction">Jurisdiction</label>
            <select
              id="policy-jurisdiction"
              value={form.jurisdiction}
              onChange={(event) => updateField('jurisdiction', event.target.value)}
            >
              {JURISDICTIONS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <fieldset className="field" style={{ border: 0, margin: 0, padding: 0 }}>
            <legend style={{ color: '#ddd6fe', fontWeight: 800, marginBottom: '0.6rem' }}>Data types collected</legend>
            <div className="checkbox-grid">
              {DATA_TYPES.map((item) => (
                <label key={item.id} className="checkbox-row" htmlFor={`data-${item.id}`}>
                  <input
                    id={`data-${item.id}`}
                    type="checkbox"
                    checked={form.dataTypes.includes(item.id)}
                    onChange={() => toggleDataType(item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button className="btn ghost" type="button" onClick={resetForm}>Reset defaults</button>
        </div>
      </section>

      <section className="panel glass-card">
        <div className="inline-actions" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div className="inline-actions" role="tablist" aria-label="Generated document type">
            <button
              className={`pill ${activeDoc === 'privacy' ? 'active' : ''}`}
              type="button"
              onClick={() => setActiveDoc('privacy')}
            >
              Privacy Policy
            </button>
            <button
              className={`pill ${activeDoc === 'terms' ? 'active' : ''}`}
              type="button"
              onClick={() => setActiveDoc('terms')}
            >
              Terms of Service
            </button>
          </div>

          <div className="inline-actions">
            <button className="btn primary" type="button" onClick={handleCopy}>Copy Text</button>
            <button className="btn ghost" type="button" onClick={handleDownload}>Download .txt</button>
          </div>
        </div>

        {status && <p><span className="badge green">{status}</span></p>}

        <label className="sr-only" htmlFor="generated-policy-output">Generated document</label>
        <textarea
          id="generated-policy-output"
          className="policy-output"
          value={generatedText}
          readOnly
          rows={28}
          style={{ width: '100%', resize: 'vertical' }}
        />
      </section>
    </div>
  );
}
