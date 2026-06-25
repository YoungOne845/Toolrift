import { useMemo, useState } from 'react';

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function buildDiff(aText, bText) {
  const a = aText.split('\n');
  const b = bText.split('\n');
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));

  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const raw = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      raw.push({ type: 'unchanged', text: a[i] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      raw.push({ type: 'removed', text: a[i] });
      i += 1;
    } else {
      raw.push({ type: 'added', text: b[j] });
      j += 1;
    }
  }
  while (i < a.length) raw.push({ type: 'removed', text: a[i++] });
  while (j < b.length) raw.push({ type: 'added', text: b[j++] });

  const merged = [];
  for (let index = 0; index < raw.length; index += 1) {
    const current = raw[index];
    const next = raw[index + 1];
    if (current.type === 'removed' && next?.type === 'added') {
      merged.push({ type: 'changed', text: `- ${current.text}\n+ ${next.text}` });
      index += 1;
    } else {
      merged.push(current);
    }
  }

  const stats = merged.reduce((acc, item) => {
    if (item.type === 'added') acc.added += 1;
    if (item.type === 'removed') acc.removed += 1;
    if (item.type === 'unchanged') acc.unchanged += 1;
    if (item.type === 'changed') acc.changed += 1;
    return acc;
  }, { added: 0, removed: 0, unchanged: 0, changed: 0 });

  return { lines: merged, stats };
}

export default function TextDiff() {
  const [left, setLeft] = useState('Hello world\nThis line will change\nThis line stays');
  const [right, setRight] = useState('Hello world\nThis line has changed\nThis line stays\nNew line added');
  const diff = useMemo(() => buildDiff(left, right), [left, right]);

  const clear = () => {
    setLeft('');
    setRight('');
  };

  return (
    <div className="form-grid">
      <section className="two-col">
        <div className="panel glass-card">
          <div className="field">
            <label htmlFor="left-text">Original text</label>
            <textarea id="left-text" value={left} onChange={(event) => setLeft(event.target.value)} />
          </div>
          <p className="field-hint">{left.length} characters · {countWords(left)} words · {left.split('\n').length} lines</p>
        </div>
        <div className="panel glass-card">
          <div className="field">
            <label htmlFor="right-text">Updated text</label>
            <textarea id="right-text" value={right} onChange={(event) => setRight(event.target.value)} />
          </div>
          <p className="field-hint">{right.length} characters · {countWords(right)} words · {right.split('\n').length} lines</p>
        </div>
      </section>

      <section className="panel glass-card">
        <div className="inline-actions" style={{ justifyContent: 'space-between' }}>
          <h2>Diff result</h2>
          <button className="btn danger" type="button" onClick={clear}>Clear All</button>
        </div>
        <div className="stats-grid">
          <div className="stat-card"><span>Added</span><strong>{diff.stats.added}</strong></div>
          <div className="stat-card"><span>Removed</span><strong>{diff.stats.removed}</strong></div>
          <div className="stat-card"><span>Changed</span><strong>{diff.stats.changed}</strong></div>
        </div>
        <p className="field-hint">Unchanged lines: {diff.stats.unchanged}</p>
        <div className="diff-output">
          {diff.lines.map((line, index) => (
            <div key={`${line.type}-${index}`} className={`diff-line diff-${line.type}`}>
              {line.type === 'added' ? '+ ' : line.type === 'removed' ? '- ' : line.type === 'unchanged' ? '  ' : ''}{line.text || ' '}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
