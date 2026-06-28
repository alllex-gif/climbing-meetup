const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

function today() {
  return new Date().toISOString().split('T')[0];
}

app.get('/api/plans', (req, res) => {
  const plans = db
    .prepare('SELECT * FROM plans WHERE date >= ? ORDER BY date ASC, created_at ASC')
    .all(today());
  res.json(plans);
});

app.post('/api/plans', (req, res) => {
  const { name, area, date, note } = req.body;
  if (!name?.trim() || !area?.trim() || !date) {
    return res.status(400).json({ error: 'name, area, and date are required' });
  }
  if (date < today()) {
    return res.status(400).json({ error: 'date cannot be in the past' });
  }
  const result = db
    .prepare('INSERT INTO plans (name, area, date, note) VALUES (?, ?, ?, ?)')
    .run(name.trim(), area.trim(), date, (note || '').trim());
  const plan = db.prepare('SELECT * FROM plans WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(plan);
});

app.delete('/api/plans/:id', (req, res) => {
  db.prepare('DELETE FROM plans WHERE id = ?').run(req.params.id);
  res.status(204).end();
});

if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(__dirname, '../client/dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
