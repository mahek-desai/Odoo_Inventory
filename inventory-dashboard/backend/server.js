// server.js - Inventory API
const express = require('express');
const cors = require('cors');
const path = require('path');
const { db, init } = require('./database');

const productsRouter = require('./routes/products');
const receiptsRouter = require('./routes/receipts');
const deliveriesRouter = require('./routes/deliveries');
const adjustmentsRouter = require('./routes/adjustments');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize DB and seed demo data
init();

// API routes
app.use('/api/products', productsRouter);
app.use('/api/receipts', receiptsRouter);
app.use('/api/deliveries', deliveriesRouter);
app.use('/api/adjustments', adjustmentsRouter);

// Dashboard aggregated stats
app.get('/api/dashboard/stats', (req, res) => {
  const now = new Date().toISOString();
  const stats = {};
  db.serialize(() => {
    db.get('SELECT SUM(stock) as total_stock, COUNT(*) as total_products FROM products', (err, r1) => {
      if (err) return res.status(500).json({ error: err.message });
      stats.totalProductsInStock = r1.total_stock || 0;
      stats.totalProducts = r1.total_products || 0;

      db.get('SELECT COUNT(1) as low_stock FROM products WHERE stock < 10', (err, r2) => {
        if (err) return res.status(500).json({ error: err.message });
        stats.lowStockItems = r2.low_stock || 0;

        db.get("SELECT COUNT(1) as pendingReceipts FROM receipts WHERE status IN ('waiting','late')", (err, r3) => {
          if (err) return res.status(500).json({ error: err.message });
          stats.pendingReceipts = r3.pendingReceipts || 0;

          db.get("SELECT COUNT(1) as pendingDeliveries FROM deliveries WHERE status IN ('waiting','late')", (err, r4) => {
            if (err) return res.status(500).json({ error: err.message });
            stats.pendingDeliveries = r4.pendingDeliveries || 0;

            db.get('SELECT COUNT(1) as transfers FROM adjustments', (err, r5) => {
              if (err) return res.status(500).json({ error: err.message });
              stats.internalTransfers = r5.transfers || 0;
              stats.asOf = now;
              res.json(stats);
            });
          });
        });
      });
    });
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Inventory API running on http://localhost:${PORT}`));
