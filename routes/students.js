const express = require("express");
const router = express.Router();
const { studentQueries } = require("../database/db");

// Función de validación para datos de estudiante
const validateStudentData = (data) => {
  const { firstname, lastname, gender, age } = data;
  const errors = [];

  if (!firstname || firstname.trim() === "") {
    errors.push("El nombre es requerido");
  }
  if (!lastname || lastname.trim() === "") {
    errors.push("El apellido es requerido");
  }
  if (!gender || gender.trim() === "") {
    errors.push("El género es requerido");
  }
  if (!age || isNaN(parseInt(age)) || parseInt(age) <= 0) {
    errors.push("La edad debe ser un número positivo");
  }

  return errors;
};

// GET /students - Obtener todos los estudiantes
router.get("/", async (req, res) => {
  try {
    const students = await studentQueries.getAll();
    res.json({
      success: true,
      data: students,
      count: students.length,
    });
  } catch (error) {
    console.error("Error al obtener estudiantes:", error);
    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
    });
  }
});

// GET /student/:id - Obtener un estudiante por ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        error: "ID inválido",
      });
    }

    const student = await studentQueries.getById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: "Estudiante no encontrado",
      });
    }

    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    console.error("Error al obtener estudiante:", error);
    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
    });
  }
});

// POST /students - Crear nuevo estudiante
router.post("/", async (req, res) => {
  try {
    const { firstname, lastname, gender, age } = req.body;

    // Validar datos
    const errors = validateStudentData(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors: errors,
      });
    }

    const studentData = {
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      gender: gender.trim(),
      age: parseInt(age),
    };

    const newStudent = await studentQueries.create(studentData);

    res.status(201).json({
      success: true,
      message: "Estudiante creado exitosamente",
      data: newStudent,
    });
  } catch (error) {
    console.error("Error al crear estudiante:", error);
    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
    });
  }
});

// PUT /student/:id - Actualizar estudiante
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { firstname, lastname, gender, age } = req.body;

    if (isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        error: "ID inválido",
      });
    }

    // Validar datos
    const errors = validateStudentData(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors: errors,
      });
    }

    const studentData = {
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      gender: gender.trim(),
      age: parseInt(age),
    };

    const updatedStudent = await studentQueries.update(id, studentData);

    res.json({
      success: true,
      message: "Estudiante actualizado exitosamente",
      data: updatedStudent,
    });
  } catch (error) {
    console.error("Error al actualizar estudiante:", error);

    if (error.message === "Estudiante no encontrado") {
      return res.status(404).json({
        success: false,
        error: "Estudiante no encontrado",
      });
    }

    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
    });
  }
});

// DELETE /student/:id - Eliminar estudiante
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        error: "ID inválido",
      });
    }

    const result = await studentQueries.delete(id);

    res.json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    console.error("Error al eliminar estudiante:", error);

    if (error.message === "Estudiante no encontrado") {
      return res.status(404).json({
        success: false,
        error: "Estudiante no encontrado",
      });
    }

    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
    });
  }
});

module.exports = router;
