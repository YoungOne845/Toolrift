import { useMemo, useState } from 'react';

const presets = [
  { label: 'Every minute', value: '* * * * *' },
  { label: 'Every hour', value: '0 * * * *' },
  { label: 'Daily at midnight', value: '0 0 * * *' },
  { label: 'Weekly on Monday', value: '0 9 * * 1' },
  { label: 'Monthly on 1st', value: '0 9 1 * *' }
];

const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function parseField(field, min, max) {
  const allowed = new Set();
  if (!field || field === '?') return { ok: false, values: allowed, text: 'invalid' };
  const parts = field.split(',');
  for (const part of parts) {
    if (part === '*') {
      for (let i = min; i <= max; i += 1) allowed.add(i);
    } else if (part.startsWith('*/')) {
      const step = Number(part.slice(2));
      if (!step) return { ok: false, values: allowed, text: 'invalid step' };
      for (let i = min; i <= max; i += step) allowed.add(i);
    } else if (part.includes('-')) {
      const [start, end] = part.split('-').map(Number);
      if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) return { ok: false, values: allowed, text: 'invalid range' };
      for (let i = Math.max(min, start); i <= Math.min(max, end); i += 1) allowed.add(i);
    } else {
      const value = Number(part);
      if (!Number.isFinite(value) || value < min || value > max) return { ok: false, values: allowed, text: 'invalid value' };
      allowed.add(value);
    }
  }
  return { ok: true, values: allowed, text: [...allowed].sort((a, b) => a - b).join(', ') };
}

function fieldText(field, label, names) {
  if (field === '*') return `every ${label}`;
  if (field.startsWith('*/')) return `every ${field.slice(2)} ${label}s`;
  if (field.includes('-')) {
    const [a, b] = field.split('-');
    const start = names ? names[Number(a)] : a;
    const end = names ? names[Number(b)] : b;
    return `${label}s ${start} through ${end}`;
  }
  if (field.includes(',')) {
    return `${label}s ${field.split(',').map((item) => names ? names[Number(item)] : item).join(', ')}`;
  }
  return `${label} ${names ? names[Number(field)] : field}`;
}

function describeCron(expression) {
  const parts = expression.trim().split(/\s+/).filter(Boolean);
  if (![5, 6].includes(parts.length)) {
    return { valid: false, error: 'Use 5 parts (minute hour day month weekday) or 6 parts (second minute hour day month weekday).' };
  }
  const hasSeconds = parts.length === 6;
  const [second, minute, hour, day, month, weekday] = hasSeconds ? parts : ['0', ...parts];
  const parsed = {
    second: parseField(second, 0, 59),
    minute: parseField(minute, 0, 59),
    hour: parseField(hour, 0, 23),
    day: parseField(day, 1, 31),
    month: parseField(month, 1, 12),
    weekday: parseField(weekday, 0, 7)
  };
  const invalid = Object.entries(parsed).find(([, result]) => !result.ok);
  if (invalid) return { valid: false, error: `Invalid ${invalid[0]} field: ${invalid[1].text}` };

  const full = [
    minute === '*' ? 'Every minute' : `At minute ${minute}`,
    hour === '*' ? 'of every hour' : `at hour ${hour}`,
    day === '*' ? 'every day' : `on day ${day}`,
    month === '*' ? 'of every month' : `in ${fieldText(month, 'month', ['', ...monthNames])}`,
    weekday === '*' ? '' : `when it is ${fieldText(weekday.replace('7', '0'), 'weekday', weekdayNames)}`
  ].filter(Boolean).join(', ');

  return {
    valid: true,
    hasSeconds,
    fields: { second, minute, hour, day, month, weekday },
    parsed,
    full
  };
}

function cronMatches(date, info) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const weekday = date.getDay();
  const weekdayMatch = info.parsed.weekday.values.has(weekday) || (weekday === 0 && info.parsed.weekday.values.has(7));
  return info.parsed.minute.values.has(date.getMinutes()) &&
    info.parsed.hour.values.has(date.getHours()) &&
    info.parsed.day.values.has(day) &&
    info.parsed.month.values.has(month) &&
    weekdayMatch;
}

function nextRuns(info) {
  if (!info.valid) return [];
  const runs = [];
  const start = new Date();
  start.setMilliseconds(0);
  start.setSeconds(0);
  start.setMinutes(start.getMinutes() + 1);
  const seconds = [...info.parsed.second.values].sort((a, b) => a - b);
  const cursor = new Date(start);
  const maxMinutes = 60 * 24 * 366 * 2;

  for (let i = 0; i < maxMinutes && runs.length < 5; i += 1) {
    if (cronMatches(cursor, info)) {
      for (const second of seconds) {
        const candidate = new Date(cursor);
        candidate.setSeconds(second);
        if (candidate > new Date()) runs.push(candidate);
        if (runs.length >= 5) break;
      }
    }
    cursor.setMinutes(cursor.getMinutes() + 1);
  }
  return runs;
}

export default function CronExplainer() {
  const [expression, setExpression] = useState('0 6 * * 1-5');
  const [builder, setBuilder] = useState({ minute: '0', hour: '9', day: '*', month: '*', weekday: '1-5' });
  const info = useMemo(() => describeCron(expression), [expression]);
  const runs = useMemo(() => nextRuns(info), [info]);

  const updateBuilder = (field, value) => {
    const next = { ...builder, [field]: value };
    setBuilder(next);
    setExpression(`${next.minute || '*'} ${next.hour || '*'} ${next.day || '*'} ${next.month || '*'} ${next.weekday || '*'}`);
  };

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Cron expression</h2>
        <div className="field">
          <label htmlFor="cron-expression">Expression</label>
          <input id="cron-expression" value={expression} onChange={(event) => setExpression(event.target.value)} placeholder="0 6 * * 1-5" />
          <p className="field-hint">Supports 5 or 6 parts, ranges, lists, wildcards, and step values like */15.</p>
        </div>

        <h3>Presets</h3>
        <div className="category-filters">
          {presets.map((preset) => (
            <button key={preset.label} className="pill" type="button" onClick={() => setExpression(preset.value)}>{preset.label}</button>
          ))}
        </div>

        <h3>Visual builder</h3>
        <div className="form-grid">
          {[
            ['minute', 'Minute', '0, 15, */10, *'],
            ['hour', 'Hour', '9, 13, */2, *'],
            ['day', 'Day of month', '1, 15, *'],
            ['month', 'Month', '1, 6, 12, *'],
            ['weekday', 'Weekday', '0 Sunday, 1 Monday, 1-5']
          ].map(([field, label, placeholder]) => (
            <div className="field" key={field}>
              <label htmlFor={`builder-${field}`}>{label}</label>
              <input id={`builder-${field}`} value={builder[field]} placeholder={placeholder} onChange={(event) => updateBuilder(field, event.target.value)} />
            </div>
          ))}
        </div>
      </section>

      <section className="panel glass-card">
        <h2>Explanation</h2>
        {!info.valid ? (
          <div className="output-box"><span className="badge red">{info.error}</span></div>
        ) : (
          <>
            <p className="output-box">{info.full}</p>
            <div className="table-wrap" style={{ marginTop: '1rem' }}>
              <table>
                <thead><tr><th>Part</th><th>Value</th><th>Plain English</th></tr></thead>
                <tbody>
                  <tr><td>Second</td><td>{info.fields.second}</td><td>{fieldText(info.fields.second, 'second')}</td></tr>
                  <tr><td>Minute</td><td>{info.fields.minute}</td><td>{fieldText(info.fields.minute, 'minute')}</td></tr>
                  <tr><td>Hour</td><td>{info.fields.hour}</td><td>{fieldText(info.fields.hour, 'hour')}</td></tr>
                  <tr><td>Day</td><td>{info.fields.day}</td><td>{fieldText(info.fields.day, 'day')}</td></tr>
                  <tr><td>Month</td><td>{info.fields.month}</td><td>{fieldText(info.fields.month, 'month', ['', ...monthNames])}</td></tr>
                  <tr><td>Weekday</td><td>{info.fields.weekday}</td><td>{fieldText(info.fields.weekday.replace('7', '0'), 'weekday', weekdayNames)}</td></tr>
                </tbody>
              </table>
            </div>

            <h3 style={{ marginTop: '1rem' }}>Next 5 runs</h3>
            <ol className="output-box">
              {runs.length ? runs.map((run) => <li key={run.toISOString()}>{run.toLocaleString()}</li>) : <li>No upcoming runs found within the next two years.</li>}
            </ol>
          </>
        )}
      </section>
    </div>
  );
}
