import { useEffect, useMemo, useState } from 'react';

const emptyExperience = { role: '', company: '', start: '', end: '', description: '' };
const emptyEducation = { school: '', degree: '', year: '' };
const emptyProject = { name: '', description: '', link: '' };
const emptyCertification = { name: '', issuer: '', year: '' };

const initialResume = {
  template: 'classic',
  personal: {
    name: 'Siyabonga Mabuza',
    title: 'Computer Science Student',
    email: 'siyabonga@example.com',
    phone: '+268 0000 0000',
    location: 'Mbabane, Eswatini',
    website: 'https://portfolio.example'
  },
  summary: 'Curious computer science student focused on building practical, useful software with clean interfaces and reliable logic.',
  experience: [{ role: 'Developer Intern', company: 'Toolrift Labs', start: '2025', end: 'Present', description: 'Built React tools, debugged production UI issues, and improved user workflows.' }],
  education: [{ school: 'University', degree: 'BSc Computer Science', year: '2026' }],
  skills: ['React', 'JavaScript', 'Vite', 'CSS', 'Problem Solving'],
  projects: [{ name: 'Toolrift', description: 'Multi-tool browser app with generators, calculators, and productivity tools.', link: 'https://example.com' }],
  certifications: [{ name: 'Software Development Fundamentals', issuer: 'Online Program', year: '2025' }]
};

function loadResume() {
  try {
    return JSON.parse(localStorage.getItem('toolrift-resume')) || initialResume;
  } catch {
    return initialResume;
  }
}

function Section({ title, children }) {
  return children && <section><h2>{title}</h2>{children}</section>;
}

export default function ResumeBuilder() {
  const [resume, setResume] = useState(loadResume);
  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    localStorage.setItem('toolrift-resume', JSON.stringify(resume));
  }, [resume]);

  const updatePersonal = (field, value) => setResume((current) => ({ ...current, personal: { ...current.personal, [field]: value } }));
  const update = (field, value) => setResume((current) => ({ ...current, [field]: value }));
  const updateArray = (field, index, key, value) => setResume((current) => ({
    ...current,
    [field]: current[field].map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item)
  }));
  const addItem = (field, item) => setResume((current) => ({ ...current, [field]: [...current[field], item] }));
  const removeItem = (field, index) => setResume((current) => ({ ...current, [field]: current[field].filter((_, itemIndex) => itemIndex !== index) }));
  const addSkills = () => {
    const skills = skillInput.split(',').map((skill) => skill.trim()).filter(Boolean);
    if (!skills.length) return;
    setResume((current) => ({ ...current, skills: Array.from(new Set([...current.skills, ...skills])) }));
    setSkillInput('');
  };
  const clearResume = () => {
    if (confirm('Clear the resume and start over?')) {
      localStorage.removeItem('toolrift-resume');
      setResume(initialResume);
    }
  };

  const contactLine = useMemo(() => [resume.personal.email, resume.personal.phone, resume.personal.location, resume.personal.website].filter(Boolean).join(' · '), [resume.personal]);

  return (
    <div className="resume-shell">
      <section className="panel glass-card resume-form-panel print-hide">
        <div className="inline-actions" style={{ justifyContent: 'space-between' }}>
          <h2>Resume form</h2>
          <button className="btn danger" type="button" onClick={clearResume}>Clear / Start Over</button>
        </div>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="template">Template</label>
            <select id="template" value={resume.template} onChange={(event) => update('template', event.target.value)}>
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
            </select>
          </div>

          <h3>Personal Info</h3>
          {Object.entries(resume.personal).map(([key, value]) => (
            <div className="field" key={key}>
              <label htmlFor={`personal-${key}`}>{key[0].toUpperCase() + key.slice(1)}</label>
              <input id={`personal-${key}`} value={value} onChange={(event) => updatePersonal(key, event.target.value)} />
            </div>
          ))}

          <div className="field">
            <label htmlFor="summary">Summary</label>
            <textarea id="summary" value={resume.summary} onChange={(event) => update('summary', event.target.value)} />
          </div>

          <Repeater title="Work Experience" field="experience" items={resume.experience} template={emptyExperience} updateArray={updateArray} addItem={addItem} removeItem={removeItem} />
          <Repeater title="Education" field="education" items={resume.education} template={emptyEducation} updateArray={updateArray} addItem={addItem} removeItem={removeItem} />

          <h3>Skills</h3>
          <div className="inline-actions">
            <input aria-label="Skills separated by commas" value={skillInput} onChange={(event) => setSkillInput(event.target.value)} placeholder="React, Java, SQL" />
            <button className="btn primary" type="button" onClick={addSkills}>Add skills</button>
          </div>
          <div className="tag-list">
            {resume.skills.map((skill) => (
              <button key={skill} className="pill" type="button" onClick={() => update('skills', resume.skills.filter((item) => item !== skill))}>{skill} ×</button>
            ))}
          </div>

          <Repeater title="Projects" field="projects" items={resume.projects} template={emptyProject} updateArray={updateArray} addItem={addItem} removeItem={removeItem} />
          <Repeater title="Certifications" field="certifications" items={resume.certifications} template={emptyCertification} updateArray={updateArray} addItem={addItem} removeItem={removeItem} />

          <button className="btn primary" type="button" onClick={() => window.print()}>Download PDF</button>
        </div>
      </section>

      <article className={`resume-preview ${resume.template}`}>
        <header className="resume-header">
          <h1>{resume.personal.name || 'Your Name'}</h1>
          <p><strong>{resume.personal.title}</strong></p>
          <p>{contactLine}</p>
        </header>
        <Section title="Summary"><p>{resume.summary}</p></Section>
        <Section title="Work Experience">
          {resume.experience.map((item, index) => item.role || item.company ? (
            <div className="resume-list-item" key={`exp-${index}`}>
              <strong>{item.role}</strong>{item.company && ` — ${item.company}`}<br />
              <small>{item.start} {item.end && `– ${item.end}`}</small>
              <p>{item.description}</p>
            </div>
          ) : null)}
        </Section>
        <Section title="Education">
          {resume.education.map((item, index) => item.school || item.degree ? <p key={`edu-${index}`}><strong>{item.degree}</strong>{item.school && ` — ${item.school}`} {item.year && `(${item.year})`}</p> : null)}
        </Section>
        <Section title="Skills"><div className="tag-list">{resume.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></Section>
        <Section title="Projects">
          {resume.projects.map((item, index) => item.name ? <div className="resume-list-item" key={`project-${index}`}><strong>{item.name}</strong><p>{item.description}</p>{item.link && <small>{item.link}</small>}</div> : null)}
        </Section>
        <Section title="Certifications">
          {resume.certifications.map((item, index) => item.name ? <p key={`cert-${index}`}><strong>{item.name}</strong>{item.issuer && ` — ${item.issuer}`} {item.year && `(${item.year})`}</p> : null)}
        </Section>
      </article>
    </div>
  );
}

function Repeater({ title, field, items, template, updateArray, addItem, removeItem }) {
  return (
    <div className="form-grid">
      <div className="inline-actions" style={{ justifyContent: 'space-between' }}>
        <h3>{title}</h3>
        <button className="btn ghost" type="button" onClick={() => addItem(field, template)}>Add</button>
      </div>
      {items.map((item, index) => (
        <div className="panel" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid var(--border)' }} key={`${field}-${index}`}>
          <div className="form-grid">
            {Object.entries(item).map(([key, value]) => (
              <div className="field" key={key}>
                <label htmlFor={`${field}-${index}-${key}`}>{key[0].toUpperCase() + key.slice(1)}</label>
                {key === 'description' ? (
                  <textarea id={`${field}-${index}-${key}`} value={value} onChange={(event) => updateArray(field, index, key, event.target.value)} />
                ) : (
                  <input id={`${field}-${index}-${key}`} value={value} onChange={(event) => updateArray(field, index, key, event.target.value)} />
                )}
              </div>
            ))}
            <button className="btn danger" type="button" onClick={() => removeItem(field, index)}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}
