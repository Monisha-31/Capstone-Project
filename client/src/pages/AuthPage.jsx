import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AuthPage({ isRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      const data = await api(isRegister ? '/auth/register' : '/auth/login', 'POST', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('name', data.name);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <h1>Medicine Reminder</h1>
      <form onSubmit={submit}>
        <h2>{isRegister ? 'Register' : 'Log in'}</h2>
        {isRegister && <label>Name<input name="name" value={form.name} onChange={change} required /></label>}
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={change} minLength="6" required /></label>
        {error && <p className="error">{error}</p>}
        <button>{isRegister ? 'Register' : 'Log in'}</button>
      </form>
      <p>{isRegister ? <Link to="/login">I already have an account</Link> : <Link to="/register">Create an account</Link>}</p>
    </main>
  );
}
