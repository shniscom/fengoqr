import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
import bcrypt from "bcryptjs";

// Persisted at DATA_DIR/fengoqr.db (mount a volume here in production).
const DATA_DIR = process.env.DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
const DB_PATH = path.join(DATA_DIR, "fengoqr.db");

declare global {
  // eslint-disable-next-line no-var
  var __fengoqrDb: DatabaseSync | undefined;
}

function createConnection(): DatabaseSync {
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_user (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL CHECK(type IN ('video','yazi','film','kampanya')),
      title TEXT NOT NULL,
      description TEXT,
      link_url TEXT,
      code TEXT,
      valid_from TEXT,
      valid_until TEXT,
      is_active INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      expires_at TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0
    );
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      expires_at TEXT NOT NULL
    );
  `);

  // Seed the initial admin account if none exists yet.
  const row = db.prepare("SELECT COUNT(*) as c FROM admin_user").get() as unknown as { c: number };
  if (row.c === 0) {
    const initialPassword = process.env.ADMIN_INITIAL_PASSWORD || "admin123";
    const hash = bcrypt.hashSync(initialPassword, 10);
    db.prepare("INSERT INTO admin_user (username, password_hash) VALUES (?, ?)").run(
      "admin",
      hash
    );
  }

  return db;
}

// Reuse a single connection across hot-reloads in dev / across requests in prod.
export const db = globalThis.__fengoqrDb ?? createConnection();
if (process.env.NODE_ENV !== "production") {
  globalThis.__fengoqrDb = db;
}
