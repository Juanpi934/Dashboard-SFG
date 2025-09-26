const express = require('express');
const router = express.Router();
const pool = require('../db');

// Listar todos los usuarios
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, name FROM users ORDER BY id');
    res.json({ success: true, users: rows });
  } catch (err) {
    console.error("Error al listar usuarios:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
