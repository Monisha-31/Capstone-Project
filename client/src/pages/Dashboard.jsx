import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import MedicineCard from './MedicineCard';

const pad = n => String(n).padStart(2, '0');
const dayOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Due Now lasts 30 minutes from the set time, after that it is Missed
function labelFor(m, now) {
  if (m.status === 'Taken') return 'Taken';
  const minutesLate = (now - new Date(`${m.date.slice(0, 10)}T${m.time}`)) / 60000;
  if (minutesLate < 0) return 'Upcoming';
  return minutesLate <= 30 ? 'Due Now' : 'Missed';
}

export default function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [now, setNow] = useState(new Date());
  const [message, setMessage] = useState('Loading...');
  const navigate = useNavigate();

  const load = () => api('/medicines')
    .then(data => { setMedicines(data); setMessage(''); })
    .catch(err => setMessage(err.message));

  useEffect(() => {
    load();
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  async function act(path, method, body) {
    try { await api(path, method, body); await load(); }
    catch (err) { setMessage(err.message); }
  }

  const today = dayOf(now);
  const todays = medicines.filter(m => m.date.slice(0, 10) === today);
  const others = medicines.filter(m => m.date.slice(0, 10) !== today);
  const due = todays.filter(m => labelFor(m, now) === 'Due Now');

  const list = items => items.map(m => (
    <MedicineCard key={m._id} medicine={m} label={labelFor(m, now)}
      onTaken={() => act(`/medicines/${m._id}`, 'PUT', { status: 'Taken' })}
      onDelete={() => window.confirm(`Delete ${m.name}?`) && act(`/medicines/${m._id}`, 'DELETE')} />
  ));

  return (
    <main>
      <header>
        <h1>Hello, {localStorage.getItem('name')}</h1>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }}>Log out</button>
      </header>
      <Link to="/add">Add medicine</Link>
      {message && <p>{message}</p>}
      {due.length > 0 && <p className="alert">Time to take: {due.map(m => m.name).join(', ')}</p>}
      <h2>Today's medicines</h2>
      {todays.length ? list(todays) : <p>No medicines for today.</p>}
      {others.length > 0 && <><h2>Other dates</h2>{list(others)}</>}
      <small>Learning project only. Not for real treatment decisions.</small>
    </main>
  );
}
