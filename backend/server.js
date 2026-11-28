const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const mongoose = require('mongoose');
const { Student, Course, Enrollment } = require('./models');
const api = require('./routes');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cis3339_homework1';
const dist = path.join(__dirname, '..', 'frontend', 'dist');

const app = express();
app.use(express.json());
app.use('/api', api);

// Serve the Vue production build; unknown GET routes fall back to index.html (Vue Router history mode)
app.use(express.static(dist));
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(dist, 'index.html'), (err) => {
    if (err) res.status(404).send('Frontend not built yet. Run: npm run build');
  });
});

app.use((err, req, res, next) => {
  if (err.status) return res.status(err.status).json({ error: err.message });
  if (err.code === 11000) return res.status(409).json({ error: 'That record already exists (duplicate)' });
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(err.errors).map((e) => e.message).join('; ') });
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    // Creates collections and unique indexes automatically on an empty database
    await Promise.all([Student, Course, Enrollment].map((m) => m.init()));
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (err) {
    console.error(`Could not connect to MongoDB at ${MONGODB_URI}: ${err.message}`);
    console.error('Make sure MongoDB Community Edition is running locally.');
    process.exit(1);
  }
}
start();
