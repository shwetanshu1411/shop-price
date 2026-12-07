require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { init } = require('./db');

const app = express();
app.set('trust proxy', 1);
app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Make sure settings exist and the table is created
app.use(async (req, res, next) => {
  if (!process.env.OWNER_PIN || !process.env.JWT_SECRET) {
    return res.status(500).json({ error: 'Server settings missing: OWNER_PIN / JWT_SECRET' });
  }
  try {
    await init();
    next();
  } catch (e) {
    res.status(500).json({ error: 'Database error: ' + e.message });
  }
});

app.use('/api', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));

module.exports = app;
