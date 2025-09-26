const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dashboardRoutes = require("./routes/dashboard");
const snapshotsRoutes = require("./routes/snapshots");

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rutas bajo /api
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/snapshots", snapshotsRoutes);

// Iniciar servidor
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Servidor backend corriendo en http://localhost:${PORT}`);
});
