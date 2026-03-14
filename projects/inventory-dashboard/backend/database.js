// database.js
// Initializes SQLite database, creates tables and seeds demo data.
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'inventory.db');
const db = new sqlite3.Database(DB_PATH);

function init() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      sku TEXT,
      category TEXT,
      stock INTEGER,
      location TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS receipts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      quantity INTEGER,
      status TEXT,
      schedule_date TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS deliveries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      quantity INTEGER,
      status TEXT,
      schedule_date TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS adjustments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      difference INTEGER,
      reason TEXT
    )`);

    // Seed minimal demo data if products empty
    db.get('SELECT COUNT(1) as c FROM products', (err, row) => {
      if (err) return console.error(err);
      if (row.c === 0) {
        const insertProduct = db.prepare('INSERT INTO products (name, sku, category, stock, location) VALUES (?, ?, ?, ?, ?)');
        const demo = [
          ['Apple - Gala', 'APL-GAL', 'Fruits', 120, 'A1'],
          ['Banana - Cavendish', 'BNA-CAV', 'Fruits', 40, 'A1'],
          ['Milk 1L', 'MLK-1L', 'Dairy', 8, 'B2'],
          ['Rice 5kg', 'RCE-5KG', 'Grocery', 200, 'C3'],
          ['Tomato', 'TMT-01', 'Vegetables', 6, 'A2']
        ];
        demo.forEach(p => insertProduct.run(p));
        insertProduct.finalize();

        const insertReceipt = db.prepare('INSERT INTO receipts (product_id, quantity, status, schedule_date) VALUES (?, ?, ?, ?)');
        insertReceipt.run(2, 50, 'waiting', new Date(Date.now()+2*24*3600*1000).toISOString());
        insertReceipt.run(3, 20, 'late', new Date(Date.now()-3*24*3600*1000).toISOString());
        insertReceipt.finalize();

        const insertDelivery = db.prepare('INSERT INTO deliveries (product_id, quantity, status, schedule_date) VALUES (?, ?, ?, ?)');
        insertDelivery.run(4, 10, 'waiting', new Date(Date.now()+1*24*3600*1000).toISOString());
        insertDelivery.run(5, 5, 'late', new Date(Date.now()-1*24*3600*1000).toISOString());
        insertDelivery.finalize();
      }
    });
  });
}

module.exports = { db, init };
