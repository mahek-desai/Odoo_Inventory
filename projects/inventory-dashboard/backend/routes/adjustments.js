const express = require('express');
const router = express.Router();
const { db } = require('../database');

router.get('/', (req, res) => {
  db.all('SELECT a.*, p.name as product_name FROM adjustments a LEFT JOIN products p ON a.product_id = p.id ORDER BY a.id DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
