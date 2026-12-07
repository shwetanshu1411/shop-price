require('dotenv').config();
const { db, init } = require('./db');

// Sample data only. Replace prices with real ones from the Admin page.
const rows = [
  ['LED Bulb 9W', 'एलईडी बल्ब 9W', 'bulb balb led roshni बल्ब लाइट', 'Lighting', 'piece', 55, 80],
  ['Ceiling Fan 48 inch', 'सीलिंग फैन 48 इंच', 'pankha fan पंखा', 'Fans', 'piece', 1650, 2100],
  ['Copper Wire 1.5mm (90m)', 'कॉपर तार 1.5mm (90 मी)', 'tar taar wire तार बंडल', 'Wiring', 'bundle', 1450, 1750],
  ['Modular Switch 6A', 'मॉड्यूलर स्विच 6A', 'switch button बटन सुइच', 'Switches', 'piece', 28, 45],
  ['MCB 32A', 'एमसीबी 32A', 'mcb fuse breaker फ्यूज', 'Switches', 'piece', 210, 290],
  ['Extension Board 4 Socket', 'एक्सटेंशन बोर्ड 4 सॉकेट', 'extension plug socket प्लग बोर्ड', 'Wiring', 'piece', 220, 320],
  ['PVC Pipe 1 inch (3m)', 'पीवीसी पाइप 1 इंच (3 मी)', 'pipe paip nal पाइप', 'Plumbing', 'piece', 180, 240],
  ['Brass Tap', 'पीतल की टोंटी', 'nal tonti tap नल टोंटी', 'Plumbing', 'piece', 120, 180],
  ['Hammer 500g', 'हथौड़ा 500 ग्राम', 'hathoda hammer हथोड़ा', 'Tools', 'piece', 150, 220],
  ['Screwdriver Set', 'पेचकस सेट', 'screwdriver pechkas pench kas', 'Tools', 'set', 90, 140],
  ['Padlock 50mm', 'ताला 50mm', 'tala lock ताला', 'Hardware', 'piece', 95, 150],
  ['Wall Paint White 4L', 'दीवार पेंट सफेद 4 लीटर', 'paint rang colour safed पेंट रंग', 'Paint', 'bucket', 1100, 1350],
];

(async () => {
  await init();
  const { rows: c } = await db.execute('SELECT COUNT(*) AS c FROM products');
  if (Number(c[0].c) > 0) return console.log('Products already exist, skipping seed.');
  await db.batch(
    rows.map((r) => ({
      sql: 'INSERT INTO products (name_en,name_hi,keywords,category,unit,cost_price,selling_price) VALUES (?,?,?,?,?,?,?)',
      args: r,
    })),
    'write'
  );
  console.log(`Added ${rows.length} sample products.`);
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
