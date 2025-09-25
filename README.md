## API Express + PostgreSQL (Users CRUD)

API REST para gestión de usuarios con PostgreSQL.

### Requisitos
- Node.js 20+ y npm
- PostgreSQL corriendo en `pg-northwind` (localhost:5432)

### Configuración
Crear archivo `.env`:
```bash
PORT=3000
PGHOST=localhost
PGPORT=5432
PGUSER=admin
PGPASSWORD=admin
PGDATABASE=northwind
```

### Instalación y ejecución
```bash
# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Ejecutar en producción
npm start

# Ejecutar en desarrollo (con auto-reload)
npm run dev
```

La API estará disponible en `http://localhost:3000`

### Endpoints

#### `GET /health` - Estado de la API
```bash
curl -X GET http://localhost:3000/health
```
**Respuesta:**
```json
{
  "status": "ok"
}
```

#### `GET /users` - Listar todos los usuarios
```bash
curl -X GET http://localhost:3000/users
```
**Respuesta:**
```json
[
  {
    "id": 1,
    "first_name": "Ada",
    "last_name": "Lovelace",
    "email": "ada@example.com"
  }
]
```

#### `GET /users/:id` - Obtener usuario por ID
```bash
curl -X GET http://localhost:3000/users/1
```
**Respuesta exitosa:**
```json
{
  "id": 1,
  "first_name": "Ada",
  "last_name": "Lovelace",
  "email": "ada@example.com"
}
```
**Error 404:**
```json
{
  "message": "User not found"
}
```

#### `POST /users` - Crear nuevo usuario
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com"
  }'
```
**Respuesta exitosa (201):**
```json
{
  "id": 2,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com"
}
```
**Error de validación (400):**
```json
{
  "message": "Validation error",
  "errors": {
    "fieldErrors": {
      "email": ["Invalid email"]
    },
    "formErrors": []
  }
}
```

#### `PUT /users/:id` - Actualizar usuario
```bash
curl -X PUT http://localhost:3000/users/2 \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Jane",
    "last_name": "Smith",
    "email": "jane@example.com"
  }'
```
**Respuesta exitosa:**
```json
{
  "id": 2,
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane@example.com"
}
```

#### `DELETE /users/:id` - Eliminar usuario
```bash
curl -X DELETE http://localhost:3000/users/2
```
**Respuesta:** Sin contenido (código 204)

### Estructura de datos
```json
{
  "first_name": "John",
  "last_name": "Doe", 
  "email": "john@example.com"
}
```

### Ejemplos de uso

#### Secuencia completa de pruebas:
```bash
# 1. Verificar salud de la API
curl http://localhost:3000/health

# 2. Listar usuarios
curl http://localhost:3000/users

# 3. Crear usuario
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"first_name": "Test", "last_name": "User", "email": "test@example.com"}'

# 4. Obtener usuario (usar ID devuelto en el paso anterior)
curl http://localhost:3000/users/1

# 5. Actualizar usuario
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"first_name": "Updated", "last_name": "User", "email": "updated@example.com"}'

# 6. Eliminar usuario
curl -X DELETE http://localhost:3000/users/1
```

#### Casos de error:
```bash
# Email inválido
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"first_name": "Test", "last_name": "User", "email": "invalid-email"}'

# Campos faltantes
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"first_name": "Test"}'

# Usuario inexistente
curl http://localhost:3000/users/999
```

### Tests
```bash
npm test
```

### Notas
- La tabla `users` se crea automáticamente al iniciar la aplicación
- Validación de email y campos requeridos incluida
- Manejo de errores con respuestas JSON apropiadas
- Todos los endpoints devuelven JSON
- Códigos de estado HTTP apropiados (200, 201, 204, 400, 404, 500)



