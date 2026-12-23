require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Medicine } = require('./models');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

const session = user => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  name: user.name
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Name, email and a password of 6+ characters are required' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: 'Wrong email or password' });
  res.json(session(user));
});

function auth(req, res, next) {
  try {
    const token = req.headers.authorization.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again' });
  }
}

// only these fields can be set by the client
const pick = body => Object.fromEntries(
  ['name', 'dosage', 'date', 'time', 'notes', 'status']
    .filter(k => body?.[k] !== undefined).map(k => [k, body[k]])
);
const own = req => ({ _id: req.params.id, user: req.userId });
const found = (res, doc) => doc ? res.json(doc) : res.status(404).json({ message: 'Medicine not found' });

app.get('/api/medicines', auth, async (req, res) =>
  res.json(await Medicine.find({ user: req.userId }).sort({ date: 1, time: 1 })));
app.get('/api/medicines/:id', auth, async (req, res) =>
  found(res, await Medicine.findOne(own(req))));
app.post('/api/medicines', auth, async (req, res) =>
  res.status(201).json(await Medicine.create({ ...pick(req.body), user: req.userId })));
app.put('/api/medicines/:id', auth, async (req, res) =>
  found(res, await Medicine.findOneAndUpdate(own(req), pick(req.body), { new: true, runValidators: true })));
app.delete('/api/medicines/:id', auth, async (req, res) =>
  found(res, await Medicine.findOneAndDelete(own(req))));

app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'Email already registered' });
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
  .catch(err => { console.error(err.message); process.exit(1); });
