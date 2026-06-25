import { useMemo, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

const currencyMap = {
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
  ZAR: 'en-ZA'
};

function addMonths(date, months) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

function calculate(principal, annualRate, years, startDate) {
  const months = Number(years) * 12;
  const monthlyRate = Number(annualRate) / 100 / 12;
  const amount = Number(principal);
  if (!amount || !months) return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0, rows: [] };
  const monthlyPayment = monthlyRate === 0 ? amount / months : amount * (monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  let balance = amount;
  const rows = [];
  for (let month = 1; month <= months; month += 1) {
    const interest = balance * monthlyRate;
    const principalPaid = Math.min(monthlyPayment - interest, balance);
    balance = Math.max(0, balance - principalPaid);
    rows.push({
      month,
      date: addMonths(new Date(startDate), month - 1),
      payment: monthlyPayment,
      principal: principalPaid,
      interest,
      balance
    });
  }
  return {
    monthlyPayment,
    totalPayment: monthlyPayment * months,
    totalInterest: monthlyPayment * months - amount,
    rows
  };
}

export default function LoanCalculator() {
  const [principal, setPrincipal] = useState(250000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [currency, setCurrency] = useState('USD');

  const result = useMemo(() => calculate(principal, rate, years, startDate), [principal, rate, years, startDate]);
  const formatter = useMemo(() => new Intl.NumberFormat(currencyMap[currency], { style: 'currency', currency }), [currency]);
  const chartData = useMemo(() => result.rows.filter((_, index) => index % Math.max(1, Math.round(result.rows.length / 24)) === 0).map((row) => ({
    name: `M${row.month}`,
    Principal: Number(row.principal.toFixed(2)),
    Interest: Number(row.interest.toFixed(2))
  })), [result.rows]);

  return (
    <div className="form-grid">
      <div className="tool-layout">
        <section className="panel glass-card">
          <h2>Loan details</h2>
          <div className="form-grid">
            <div className="field"><label htmlFor="principal">Principal amount</label><input id="principal" type="number" min="0" value={principal} onChange={(event) => setPrincipal(event.target.value)} /></div>
            <div className="field"><label htmlFor="rate">Annual interest rate (%)</label><input id="rate" type="number" min="0" step="0.01" value={rate} onChange={(event) => setRate(event.target.value)} /></div>
            <div className="field"><label htmlFor="years">Loan term (years)</label><input id="years" type="number" min="1" value={years} onChange={(event) => setYears(event.target.value)} /></div>
            <div className="field"><label htmlFor="start-date">Start date</label><input id="start-date" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /></div>
            <div className="field"><label htmlFor="currency">Currency</label><select id="currency" value={currency} onChange={(event) => setCurrency(event.target.value)}><option>USD</option><option>EUR</option><option>GBP</option><option>ZAR</option></select></div>
          </div>
        </section>

        <section className="panel glass-card">
          <h2>Summary</h2>
          <div className="stats-grid">
            <div className="stat-card"><span>Monthly payment</span><strong>{formatter.format(result.monthlyPayment)}</strong></div>
            <div className="stat-card"><span>Total payment</span><strong>{formatter.format(result.totalPayment)}</strong></div>
            <div className="stat-card"><span>Total interest</span><strong>{formatter.format(result.totalInterest)}</strong></div>
          </div>
          <div style={{ width: '100%', height: 330, marginTop: '1rem' }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => formatter.format(value)} />
                <Legend />
                <Bar dataKey="Principal" stackId="a" fill="var(--accent-2)" />
                <Bar dataKey="Interest" stackId="a" fill="var(--danger)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="panel glass-card">
        <h2>Amortization table</h2>
        <div className="table-wrap" style={{ maxHeight: '520px' }}>
          <table>
            <thead><tr><th>Month</th><th>Payment date</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Remaining Balance</th></tr></thead>
            <tbody>
              {result.rows.map((row) => (
                <tr key={row.month}>
                  <td>{row.month}</td>
                  <td>{row.date.toLocaleDateString()}</td>
                  <td>{formatter.format(row.payment)}</td>
                  <td>{formatter.format(row.principal)}</td>
                  <td>{formatter.format(row.interest)}</td>
                  <td>{formatter.format(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
