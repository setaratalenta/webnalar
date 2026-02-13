import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database ' + dbPath + ': ' + err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password TEXT,
            role TEXT
            )`,
    (err) => {
        if (err) {
            // Table already created
        } else {
            // Table just created, creating some rows
            const insert = 'INSERT OR IGNORE INTO users (email, password, role) VALUES (?,?,?)';
            db.run(insert, ["admin@admin.com", "admin", "admin"]);
            console.log('Admin user created/ensured.');
        }
    });
    
    // Create a logs table for dashboard activity
    db.run(`CREATE TABLE IF NOT EXISTS activity_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT,
            action TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )`);

    // Create articles table
    db.run(`CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            content TEXT,
            image TEXT,
            seo_title TEXT,
            seo_desc TEXT,
            seo_keywords TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )`);

    // Create products table
    db.run(`CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            description TEXT,
            category TEXT,
            level TEXT,
            type TEXT,
            module_count INTEGER,
            price INTEGER,
            features TEXT,
            image TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )`, (err) => {
                if (!err) {
                     // Try to add new columns if table already existed without them
                     db.run("ALTER TABLE products ADD COLUMN level TEXT", () => {});
                     db.run("ALTER TABLE products ADD COLUMN type TEXT", () => {});
                     db.run("ALTER TABLE products ADD COLUMN price INTEGER", () => {});
                     db.run("ALTER TABLE products ADD COLUMN features TEXT", () => {});
                }
            });
            
    // Create settings table (for GA, etc)
    db.run(`CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT
            )`);
  }
});

export default db;
