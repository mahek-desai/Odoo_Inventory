const express = require('express');
const router = express.Router();
const { db } = require('../database');

router.get('/', (req, res) => {
  db.all('SELECT r.*, p.name as product_name FROM receipts r LEFT JOIN products p ON r.product_id = p.id ORDER BY r.schedule_date DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
