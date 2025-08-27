# API de Estudiantes - Node.js y SQLite3

Una API REST completa para la gestión de estudiantes construida con Node.js, Express.js y SQLite3.

## Características

- ✅ CRUD completo para estudiantes
- ✅ Base de datos SQLite3
- ✅ Validación de datos
- ✅ Manejo de errores
- ✅ Soporte para form-data (compatible con Postman)
- ✅ CORS habilitado

## Estructura del Proyecto

```
taller1/
├── database/
│   ├── db.js              # Configuración y queries de la base de datos
│   └── students.db        # Base de datos SQLite (se crea automáticamente)
├── routes/
│   └── students.js        # Rutas de la API para estudiantes
├── package.json           # Dependencias y scripts
├── server.js             # Servidor principal
└── README.md             # Documentación
```

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor:

```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor se ejecutará en `http://localhost:8000`

## Endpoints de la API

### Obtener todos los estudiantes

```
GET /students
```

### Obtener un estudiante por ID

```
GET /student/:id
```

### Crear un nuevo estudiante

```
POST /students
Content-Type: application/x-www-form-urlencoded

Campos requeridos:
- firstname: string
- lastname: string
- gender: string
- age: number
```

### Actualizar un estudiante

```
PUT /student/:id
Content-Type: application/x-www-form-urlencoded

Campos requeridos:
- firstname: string
- lastname: string
- gender: string
- age: number
```

### Eliminar un estudiante

```
DELETE /student/:id
```

## Estructura de Datos

### Estudiante

```json
{
  "id": 1,
  "firstname": "Juan",
  "lastname": "Pérez",
  "gender": "masculino",
  "age": 35,
  "created_at": "2025-01-27 10:30:00",
  "updated_at": "2025-01-27 10:30:00"
}
```

## Respuestas de la API

### Respuesta exitosa

```json
{
  "success": true,
  "data": { ... },
  "message": "Operación exitosa"
}
```

### Respuesta de error

```json
{
  "success": false,
  "error": "Descripción del error",
  "errors": ["Lista de errores de validación"]
}
```

## Pruebas con Postman

La API está diseñada para ser compatible con la colección de Postman proporcionada. Puedes usar los endpoints tal como están definidos en la colección, simplemente cambiando la URL base a `http://localhost:8000`.

## Tecnologías Utilizadas

- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web para Node.js
- **SQLite3**: Base de datos relacional ligera
- **Multer**: Middleware para manejar form-data
- **CORS**: Middleware para Cross-Origin Resource Sharing

## Scripts Disponibles

- `npm start`: Inicia el servidor en modo producción
- `npm run dev`: Inicia el servidor en modo desarrollo con nodemon
- `npm test`: Placeholder para tests (no implementado aún)

## Desarrollo

Para contribuir al proyecto:

1. Clona el repositorio
2. Instala las dependencias con `npm install`
3. Inicia el servidor en modo desarrollo con `npm run dev`
4. Realiza tus cambios
5. Prueba la API usando Postman o curl

## Base de Datos

La base de datos SQLite se crea automáticamente en `database/students.db` cuando inicias el servidor por primera vez. La tabla `students` se crea con la siguiente estructura:

```sql
CREATE TABLE students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstname TEXT NOT NULL,
  lastname TEXT NOT NULL,
  gender TEXT NOT NULL,
  age INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```
