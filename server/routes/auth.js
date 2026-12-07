const router = require('express').Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const fails = {}; // ip -> { n, t }
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();

router.post('/login', (req, res) => {
  const ip = req.ip;
  const f = fails[ip] || { n: 0, t: 0 };
  if (f.n >= 5 && Date.now() - f.t < 15 * 60 * 1000) {
    return res.status(429).json({ error: 'Too many tries. Wait 15 minutes.' });
  }
  const ok = crypto.timingSafeEqual(sha(req.body.pin || ''), sha(process.env.OWNER_PIN));
  if (!ok) {
    fails[ip] = { n: f.n + 1, t: Date.now() };
    return res.status(401).json({ error: 'Wrong PIN' });
  }
  delete fails[ip];
  const token = jwt.sign({ role: 'owner' }, process.env.JWT_SECRET, { expiresIn: '30d' });
  res.json({ token });
});

module.exports = router;
