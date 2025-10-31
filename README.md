📝 Task Manager API

API RESTful desarrollada con NestJS, TypeScript y PostgreSQL/SQLite para gestionar tareas personales con autenticación JWT, validaciones, documentación Swagger y pruebas automatizadas.




🚀 Características

    Registro e inicio de sesión con JWT

    CRUD completo de tareas

    Validaciones con DTOs (class-validator)

    Paginación en listado de tareas

    Protección de rutas con JwtAuthGuard

    Documentación Swagger en /api

    Persistencia con TypeORM (PostgreSQL o SQLite)

    Pruebas unitarias y e2e con Jest





📦 Requisitos

Nodejs (v18 o superior)

npm (v9 o superior)

Git




⚙️ Instalación

1. Instalar Nest CLI

npm install -g @nestjs/cli

2. Clonar el repositorio

git clone https://github.com/tu-usuario/task-manager-api.git
cd task-manager-api

3. Instalar dependencias

npm install




🧱 Estructura del Proyecto


src/
├── auth/              # Módulo de autenticación (registro, login, JWT)
├── users/             # Módulo de usuarios
├── tasks/             # Módulo de tareas (CRUD)
├── main.ts            # Punto de entrada
├── app.module.ts      # Módulo raíz
test/                  # Pruebas e2e




🛠️ Librerías utilizadas

# NestJS y utilidades
npm install @nestjs/common @nestjs/core @nestjs/platform-express @nestjs/config

# Base de datos y ORM
npm install @nestjs/typeorm typeorm pg sqlite3

# Autenticación
npm install @nestjs/jwt passport-jwt passport bcrypt
npm install --save-dev @types/passport-jwt @types/bcrypt

# Validación
npm install class-validator class-transformer

# Documentación Swagger
npm install @nestjs/swagger swagger-ui-express

# Testing
npm install --save-dev jest @nestjs/testing ts-jest supertest @types/jest @types/supertest




⚙️ Configuración de la base de datos

Por defecto, el proyecto usa SQLite para desarrollo. Puedes cambiar a PostgreSQL editando TypeOrmModule.forRoot() en app.module.ts.

TypeOrmModule.forRoot({
  type: 'sqlite', // Cambia a 'postgres' si usas PostgreSQL
  database: 'db.sqlite', // O usa 'postgres' y configura host, port, username, password, database
  entities: [User, Task],
  synchronize: true,
}),




▶️ Ejecutar el proyecto

npm run start:dev

La API estará disponible en:

http://localhost:3000

La documentación Swagger estará en:

http://localhost:3000/api





🔐 Endpoints principales

Método	 Ruta	              Descripción
POST	   /auth/register	     Registro de usuario
POST	   /auth/login         Login y obtención de token JWT
GET	   /tasks	           Listar tareas (paginadas)
POST	   /tasks	           Crear nueva tarea
GET	   /tasks/:id	        Ver detalle de tarea
PATCH	   /tasks/:id	        Actualizar tarea
DELETE	/tasks/:id	        Eliminar tarea





🧪 Ejecutar pruebas

Pruebas unitarias:

npm run test


Pruebas end-to-end (e2e):

npm run test:e2e



### Variables de Entorno

Crear archivo `.env` en la raíz:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=task_manager

# JWT
JWT_SECRET=tu_secret_super_seguro
JWT_EXPIRATION=1d

# App
PORT=3000
NODE_ENV=development

`


Proyecto hecho por Steven Hidalgo Sanchez.
Clan Linus.





