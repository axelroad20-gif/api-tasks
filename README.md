# API REST CRUD - Tasks

API RESTful desarrollada con Node.js y Express que implementa un CRUD completo sobre el recurso **tareas (tasks)**.

> Desarrollado con apoyo de IA (Claude - Anthropic)

## Instalación

npm install

## Variables de entorno

Crea un archivo `.env` basado en `.env.example`:

PORT=3000

## Ejecución

npm run dev

npm start

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /tasks | Listar todas las tareas |
| GET | /tasks/:id | Obtener tarea por ID |
| POST | /tasks | Crear nueva tarea |
| PUT | /tasks/:id | Actualizar tarea completa |
| DELETE | /tasks/:id | Eliminar tarea |

## Estructura del proyecto

src/
- config/ → Configuración de la app
- controllers/ → Lógica de negocio
- middlewares/ → Validaciones y manejo de errores
- routes/ → Definición de endpoints
- data/ → Persistencia en JSON local

## Probar con curl

curl http://localhost:3000/tasks

curl http://localhost:3000/tasks/1

curl -X DELETE http://localhost:3000/tasks/1