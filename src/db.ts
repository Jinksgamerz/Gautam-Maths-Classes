import Database from 'better-sqlite3';

const db = new Database('gmc.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    studentName TEXT NOT NULL,
    studentClass TEXT NOT NULL,
    parentName TEXT NOT NULL,
    phone TEXT NOT NULL,
    message TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
