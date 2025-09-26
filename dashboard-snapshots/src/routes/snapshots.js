const express = require("express");
const router = express.Router();
const pool = require("../db");

// Crear snapshot
router.post("/", async (req, res) => {
  try {
    const { name, created_by, filters } = req.body;
    if (!name || !created_by) {
      return res.status(400).json({ success: false, error: "Faltan campos obligatorios" });
    }

    let query = "SELECT * FROM calls WHERE 1=1";
    const params = [];

    if (filters?.date_from) {
      query += " AND call_date >= ?";
      params.push(filters.date_from);
    }
    if (filters?.date_to) {
      query += " AND call_date <= ?";
      params.push(filters.date_to);
    }
    if (filters?.agent_id) {
      query += " AND agent_id = ?";
      params.push(filters.agent_id);
    }
    if (filters?.campaign_id) {
      query += " AND campaign_id = ?";
      params.push(filters.campaign_id);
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

    const [result] = await pool.execute(
      "INSERT INTO snapshots (name, created_by, filters, metrics) VALUES (?, ?, ?, ?)",
      [name, created_by, JSON.stringify(filters || {}), JSON.stringify(metrics)]
    );

    res.json({
      success: true,
      snapshot: {
        id: result.insertId,
        name,
        created_by,
        created_at: new Date(),
        filters: filters || {},
        metrics,
      },
    });
  } catch (err) {
    console.error("Error al crear snapshot:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Listar snapshots (con filtros opcionales)
router.get("/", async (req, res) => {
  try {
    const { date_from, date_to, agent_id, campaign_id } = req.query;

    let query = "SELECT * FROM snapshots WHERE 1=1";
    const params = [];

    if (date_from) {
      query += " AND JSON_EXTRACT(filters, '$.date_from') >= ?";
      params.push(date_from);
    }
    if (date_to) {
      query += " AND JSON_EXTRACT(filters, '$.date_to') <= ?";
      params.push(date_to);
    }
    if (agent_id) {
      query += " AND JSON_EXTRACT(filters, '$.agent_id') = ?";
      params.push(agent_id);
    }
    if (campaign_id) {
      query += " AND JSON_EXTRACT(filters, '$.campaign_id') = ?";
      params.push(campaign_id);
    }

    query += " ORDER BY created_at DESC";

    const [rows] = await pool.execute(query, params);
    res.json({ success: true, snapshots: rows });
  } catch (err) {
    console.error("Error al listar snapshots:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Consultar snapshot por id
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM snapshots WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Snapshot no encontrado" });
    res.json({ success: true, snapshot: rows[0] });
  } catch (err) {
    console.error("Error al obtener snapshot:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Eliminar snapshot
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await pool.execute("DELETE FROM snapshots WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, error: "Snapshot no encontrado" });
    res.json({ success: true });
  } catch (err) {
    console.error("Error al eliminar snapshot:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
