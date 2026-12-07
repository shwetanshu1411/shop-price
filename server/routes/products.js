const router = require('express').Router();
const { db } = require('../db');
const auth = require('../middleware/auth');

const bad = (msg) => Object.assign(new Error(msg), { status: 400 });

const clean = (b) => {
  const p = {
    name_en: String(b.name_en || '').trim(),
    name_hi: String(b.name_hi || '').trim(),
    keywords: String(b.keywords || '').trim(),
    category: String(b.category || '').trim(),
    unit: String(b.unit || '').trim(),
    cost_price: Number(b.cost_price),
    selling_price: Number(b.selling_price),
  };
  if (!p.name_en && !p.name_hi) throw bad('Product name is required');
  if (!(p.cost_price >= 0) || !(p.selling_price >= 0)) throw bad('Prices must be numbers');
  return p;
};

const INSERT =
  'INSERT INTO products (name_en, name_hi, keywords, category, unit, cost_price, selling_price) VALUES (?,?,?,?,?,?,?)';
const args = (p) => [p.name_en, p.name_hi, p.keywords, p.category, p.unit, p.cost_price, p.selling_price];

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((e) => res.status(e.status || 500).json({ error: e.message }));

// Anyone can read (family use). Changes need the owner PIN login.
router.get('/', wrap(async (req, res) => {
  const r = await db.execute('SELECT * FROM products ORDER BY category, name_en');
  res.json(r.rows.map((row) => Object.fromEntries(r.columns.map((c) => [c, row[c]]))));
}));

router.post('/', auth, wrap(async (req, res) => {
  const r = await db.execute({ sql: INSERT, args: args(clean(req.body)) });
  res.status(201).json({ id: Number(r.lastInsertRowid) });
}));

router.put('/:id', auth, wrap(async (req, res) => {
  const p = clean(req.body);
  const r = await db.execute({
    sql: `UPDATE products SET name_en=?, name_hi=?, keywords=?, category=?, unit=?,
          cost_price=?, selling_price=?, updated_at=datetime('now') WHERE id=?`,
    args: [...args(p), Number(req.params.id)],
  });
  if (!r.rowsAffected) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
}));

router.delete('/:id', auth, wrap(async (req, res) => {
  await db.execute({ sql: 'DELETE FROM products WHERE id = ?', args: [Number(req.params.id)] });
  res.json({ ok: true });
}));

router.post('/import', auth, wrap(async (req, res) => {
  const items = (req.body.items || []).map(clean);
  await db.batch(items.map((p) => ({ sql: INSERT, args: args(p) })), 'write');
  res.json({ imported: items.length });
}));

module.exports = router;
