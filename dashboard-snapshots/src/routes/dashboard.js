const express = require("express");
const router = express.Router();
const pool = require("../db");

// Endpoint para métricas del dashboard
router.get("/", async (req, res) => {
  try {
    const { date_from, date_to, agent_id, campaign_id } = req.query;

    let query = "SELECT * FROM calls WHERE 1=1";
    const params = [];

    if (date_from) {
      query += " AND call_date >= ?";
      params.push(date_from);
    }
    if (date_to) {
      query += " AND call_date <= ?";
      params.push(date_to);
    }
    if (agent_id) {
      query += " AND agent_id = ?";
      params.push(agent_id);
    }
    if (campaign_id) {
      query += " AND campaign_id = ?";
      params.push(campaign_id);
    }

    const [rows] = await pool.execute(query, params);

    const totalGestiones = rows.length;
    const totalContactos = rows.filter(r => r.outcome_id === 1 || r.outcome_id === 2).length;
    const totalVentas = rows.filter(r => r.outcome_id === 1).length;

    const metrics = {
      contactabilidad: totalGestiones ? totalContactos / totalGestiones : 0,
      penetracion_bruta: totalGestiones ? totalVentas / totalGestiones : 0,
      penetracion_neta: totalContactos ? totalVentas / totalContactos : 0,
      total_gestiones: totalGestiones,
      total_contactos: totalContactos,
      total_ventas: totalVentas,
    };

    res.json({ success: true, metrics });
  } catch (err) {
    console.error("Error en dashboard:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
