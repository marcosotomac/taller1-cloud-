const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "students.db");

// Crear conexión a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error al conectar con la base de datos:", err.message);
  } else {
    console.log("Conectado a la base de datos SQLite");
  }
});

// Función para inicializar la base de datos
const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstname TEXT NOT NULL,
        lastname TEXT NOT NULL,
        gender TEXT NOT NULL,
        age INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    db.run(createTableQuery, (err) => {
      if (err) {
        console.error("Error al crear la tabla students:", err.message);
        reject(err);
      } else {
        console.log("Tabla students creada o ya existe");
        resolve();
      }
    });
  });
};

// Funciones para manejar estudiantes
const studentQueries = {
  // Obtener todos los estudiantes
  getAll: () => {
    return new Promise((resolve, reject) => {
      const query = "SELECT * FROM students ORDER BY id";
      db.all(query, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  },

  // Obtener estudiante por ID
  getById: (id) => {
    return new Promise((resolve, reject) => {
      const query = "SELECT * FROM students WHERE id = ?";
      db.get(query, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  },

  // Crear nuevo estudiante
  create: (student) => {
    return new Promise((resolve, reject) => {
      const { firstname, lastname, gender, age } = student;
      const query = `
        INSERT INTO students (firstname, lastname, gender, age) 
        VALUES (?, ?, ?, ?)
      `;

      db.run(query, [firstname, lastname, gender, age], function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, ...student });
        }
      });
    });
  },

  // Actualizar estudiante
  update: (id, student) => {
    return new Promise((resolve, reject) => {
      const { firstname, lastname, gender, age } = student;
      const query = `
        UPDATE students 
        SET firstname = ?, lastname = ?, gender = ?, age = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;

      db.run(query, [firstname, lastname, gender, age, id], function (err) {
        if (err) {
          reject(err);
        } else {
          if (this.changes === 0) {
            reject(new Error("Estudiante no encontrado"));
          } else {
            resolve({ id: parseInt(id), ...student });
          }
        }
      });
    });
  },

  // Eliminar estudiante
  delete: (id) => {
    return new Promise((resolve, reject) => {
      const query = "DELETE FROM students WHERE id = ?";

      db.run(query, [id], function (err) {
        if (err) {
          reject(err);
        } else {
          if (this.changes === 0) {
            reject(new Error("Estudiante no encontrado"));
          } else {
            resolve({
              message: "Estudiante eliminado correctamente",
              id: parseInt(id),
            });
          }
        }
      });
    });
  },
};

module.exports = {
  db,
  initializeDatabase,
  studentQueries,
};
