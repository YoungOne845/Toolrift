import { useMemo, useState } from 'react';

const cities = [
  ['Mbabane', 2], ['Johannesburg', 2], ['Cape Town', 2], ['Maputo', 2], ['Harare', 2], ['Lusaka', 2], ['Nairobi', 3], ['Kampala', 3], ['Addis Ababa', 3], ['Cairo', 2],
  ['Lagos', 1], ['Accra', 0], ['Casablanca', 1], ['London', 0], ['Dublin', 0], ['Lisbon', 0], ['Paris', 1], ['Berlin', 1], ['Rome', 1], ['Madrid', 1],
  ['Amsterdam', 1], ['Stockholm', 1], ['Athens', 2], ['Istanbul', 3], ['Dubai', 4], ['Doha', 3], ['Riyadh', 3], ['Mumbai', 5.5], ['New Delhi', 5.5], ['Bangkok', 7],
  ['Singapore', 8], ['Hong Kong', 8], ['Beijing', 8], ['Shanghai', 8], ['Tokyo', 9], ['Seoul', 9], ['Sydney', 10], ['Melbourne', 10], ['Auckland', 12], ['Honolulu', -10],
  ['Anchorage', -9], ['Los Angeles', -8], ['San Francisco', -8], ['Denver', -7], ['Chicago', -6], ['Mexico City', -6], ['New York', -5], ['Toronto', -5], ['Miami', -5], ['Bogota', -5],
  ['Lima', -5], ['Caracas', -4], ['Santiago', -4], ['Buenos Aires', -3], ['São Paulo', -3], ['Reykjavik', 0], ['Moscow', 3], ['Tehran', 3.5], ['Jakarta', 7], ['Manila', 8]
].map(([city, offset]) => ({ city, offset }));

function pad(value) {
  return String(value).padStart(2, '0');
}

function offsetLabel(offset) {
  const sign = offset >= 0 ? '+' : '-';
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  return `UTC${sign}${pad(hours)}:${pad(minutes)}`;
}

function toCityDate(localDateTime, offset) {
  const localDate = new Date(localDateTime);
  const utcMs = localDate.getTime() + localDate.getTimezoneOffset() * 60000;
  return new Date(utcMs + offset * 60 * 60000);
}

function classifyHour(hour) {
  if (hour >= 9 && hour < 17) return { label: 'Working hours', cls: 'time-green' };
  if ((hour >= 7 && hour < 9) || (hour >= 17 && hour < 21)) return { label: 'Early / late', cls: 'time-yellow' };
  return { label: 'Night', cls: 'time-red' };
}

function localDateTimeValue() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:00`;
}

export default function TimezonePlanner() {
  const [selected, setSelected] = useState([cities[0], cities[15], cities[46]]);
  const [dateTime, setDateTime] = useState(localDateTimeValue());
  const [cityInput, setCityInput] = useState('');

  const rows = useMemo(() => selected.map((city) => {
    const date = toCityDate(dateTime, city.offset);
    return { city, date, status: classifyHour(date.getHours()) };
  }), [selected, dateTime]);

  const suggestion = useMemo(() => {
    if (!selected.length) return 'Add at least one city to calculate a meeting window.';
    const base = new Date(dateTime);
    base.setMinutes(0, 0, 0);
    for (let hour = 0; hour < 24; hour += 1) {
      const candidate = new Date(base);
      candidate.setHours(hour);
      const candidateValue = `${candidate.getFullYear()}-${pad(candidate.getMonth() + 1)}-${pad(candidate.getDate())}T${pad(candidate.getHours())}:00`;
      const allGreen = selected.every((city) => {
        const cityDate = toCityDate(candidateValue, city.offset);
        return cityDate.getHours() >= 9 && cityDate.getHours() < 17;
      });
      if (allGreen) return `Best overlap: ${candidate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} in your local timezone.`;
    }
    return 'No perfect 9am–5pm overlap found on this date. Try a compromise in the yellow windows.';
  }, [selected, dateTime]);

  const addCity = () => {
    const match = cities.find((item) => item.city.toLowerCase() === cityInput.trim().toLowerCase());
    if (!match || selected.some((item) => item.city === match.city) || selected.length >= 5) return;
    setSelected((current) => [...current, match]);
    setCityInput('');
  };

  const removeCity = (cityName) => setSelected((current) => current.filter((item) => item.city !== cityName));

  return (
    <div className="tool-layout">
      <section className="panel glass-card">
        <h2>Meeting setup</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="meeting-time">Date and time in your local timezone</label>
            <input id="meeting-time" type="datetime-local" value={dateTime} onChange={(event) => setDateTime(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="city-search">Add city / timezone</label>
            <div className="inline-actions">
              <input id="city-search" list="city-list" value={cityInput} onChange={(event) => setCityInput(event.target.value)} placeholder="Search a city..." />
              <button className="btn primary" type="button" onClick={addCity} disabled={selected.length >= 5}>Add</button>
            </div>
            <datalist id="city-list">
              {cities.map((city) => <option key={city.city} value={city.city}>{offsetLabel(city.offset)}</option>)}
            </datalist>
            <p className="field-hint">You can add up to 5 cities. Offsets are fixed UTC offsets for predictable offline calculations.</p>
          </div>
        </div>

        <h3>Selected cities</h3>
        <div className="tag-list">
          {selected.map((city) => (
            <button className="pill" type="button" key={city.city} onClick={() => removeCity(city.city)}>
              {city.city} {offsetLabel(city.offset)} ×
            </button>
          ))}
        </div>
      </section>

      <section className="panel glass-card">
        <h2>Timezone table</h2>
        <p><span className="badge green">{suggestion}</span></p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>City</th><th>UTC Offset</th><th>Local time there</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.city.city}>
                  <td>{row.city.city}</td>
                  <td>{offsetLabel(row.city.offset)}</td>
                  <td>{row.date.toLocaleString([], { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                  <td><span className={`badge ${row.status.cls.replace('time-', '')}`}>{row.status.label}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
