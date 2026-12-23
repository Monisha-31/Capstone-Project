import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';

export default function MedicineForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', dosage: '', date: '', time: '', notes: '' });
  const [error, setError] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    if (!id) return setForm({ name: '', dosage: '', date: '', time: '', notes: '' });
    api(`/medicines/${id}`)
      .then(m => setForm({ name: m.name, dosage: m.dosage, date: m.date.slice(0, 10), time: m.time, notes: m.notes }))
      .catch(err => setError(err.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.dosage.trim()) return setError('Medicine name and dosage cannot be blank');
    try {
      // editing sets the medicine back to Pending
      await api(id ? `/medicines/${id}` : '/medicines', id ? 'PUT' : 'POST', { ...form, status: 'Pending' });
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  const field = (label, name, type = 'text', required = true) => (
    <label>{label}<input type={type} name={name} value={form[name]} onChange={change} required={required} /></label>
  );

  return (
    <main>
      <h1>{id ? 'Edit medicine' : 'Add medicine'}</h1>
      <form onSubmit={submit}>
        {field('Medicine name', 'name')}
        {field('Dosage (e.g. 1 tablet)', 'dosage')}
        {field('Date', 'date', 'date')}
        {field('Time', 'time', 'time')}
        {field('Notes (optional)', 'notes', 'text', false)}
        {error && <p className="error">{error}</p>}
        <button>Save medicine</button>
        <Link to="/">Cancel</Link>
      </form>
    </main>
  );
}
