const pool = require('./src/db');

(async () => {
  try {
    const [rows] = await pool.execute('SELECT 1 + 1 AS result');
    console.log('Conexión exitosa:', rows);
    process.exit();
  } catch (err) {
    console.error('Error de conexión:', err.message);
    process.exit(1);
  }
})();
