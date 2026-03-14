const express = require('express');
const router = express.Router();
const { db } = require('../database');

router.get('/', (req, res) => {
  db.all('SELECT d.*, p.name as product_name FROM deliveries d LEFT JOIN products p ON d.product_id = p.id ORDER BY d.schedule_date DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
