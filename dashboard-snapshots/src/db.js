// src/db.js
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",   // Cambia si tu DB está en otro host
  user: "root",        // Tu usuario de MySQL
  password: "",        // Tu password de MySQL
  database: "dashboard_db",  // Nombre de tu base de datos
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
