const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const studentsRoutes = require("./routes/students");
const { initializeDatabase } = require("./database/db");

const app = express();
const PORT = process.env.PORT || 8000;

// Configurar multer para manejar form-data
const upload = multer();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/students", upload.none(), studentsRoutes);
app.use("/student", upload.none(), studentsRoutes);

// Ruta raíz
app.get("/", (req, res) => {
  res.json({
    message: "API de Estudiantes funcionando correctamente",
    endpoints: {
      "GET /students": "Obtener todos los estudiantes",
      "GET /student/:id": "Obtener un estudiante por ID",
      "POST /students": "Crear un nuevo estudiante",
      "PUT /student/:id": "Actualizar un estudiante por ID",
      "DELETE /student/:id": "Eliminar un estudiante por ID",
    },
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Algo salió mal!" });
});

// Inicializar la base de datos y arrancar el servidor
initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
      console.log(`API disponible en: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error al inicializar la base de datos:", err);
    process.exit(1);
  });

module.exports = app;
