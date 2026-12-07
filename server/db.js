const { createClient } = require('@libsql/client');
const fs = require('fs');
const path = require('path');

// Turso in production; a local file if TURSO_DATABASE_URL is empty
const url = process.env.TURSO_DATABASE_URL || 'file:data/shop.db';
if (url.startsWith('file:')) fs.mkdirSync(path.dirname(url.slice(5)), { recursive: true });

const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN || undefined });

let ready;
const init = () => {
  if (!ready) {
    ready = db
      .execute(
        `CREATE TABLE IF NOT EXISTS products (
          id            INTEGER PRIMARY KEY AUTOINCREMENT,
          name_en       TEXT NOT NULL DEFAULT '',
          name_hi       TEXT NOT NULL DEFAULT '',
          keywords      TEXT NOT NULL DEFAULT '',
          category      TEXT NOT NULL DEFAULT '',
          unit          TEXT NOT NULL DEFAULT '',
          cost_price    REAL NOT NULL DEFAULT 0,
          selling_price REAL NOT NULL DEFAULT 0,
          updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      )
      .catch((e) => {
        ready = null;
        throw e;
      });
  }
  return ready;
};

module.exports = { db, init };
