# Backend — Alrededor de los EE. UU.

## Descripción

API REST desarrollada con Node.js, Express y MongoDB como parte
del Proyecto 19 del programa de Desarrollo Web de TripleTen.

El servidor permite administrar usuarios y tarjetas, implementar
autenticación y almacenar información en MongoDB Atlas.

## Funcionalidades

- Registro de usuarios.
- Inicio de sesión.
- Autenticación mediante JWT.
- Protección de rutas privadas.
- Consulta y actualización del perfil.
- Actualización del avatar.
- Consulta y creación de tarjetas.
- Eliminación de tarjetas.
- Agregar y quitar Me gusta.
- Validación de datos y manejo de errores.

## Tecnologías

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- ESLint

## Instalación

```bash
npm ci
```

## Variables de entorno

Crear un archivo `.env` dentro de `backend` con las siguientes variables:

```env
NODE_ENV=development
PORT=3000
MONGO_URL=URL_DE_CONEXION_MONGODB
JWT_SECRET=CLAVE_SECRETA
```

No subir el archivo `.env` a GitHub.

## Ejecución

Modo desarrollo:

```bash
npm run dev
```

Modo normal:

```bash
npm run start
```

El servidor utiliza el puerto 3000 de forma predeterminada.

## Rutas principales

| Método | Ruta | Descripción |
|---|---|---|
| POST | /signup | Registrar usuario |
| POST | /signin | Iniciar sesión |
| GET | /users/me | Obtener perfil |
| PATCH | /users/me | Actualizar perfil |
| PATCH | /users/me/avatar | Actualizar avatar |
| GET | /cards | Obtener tarjetas |
| POST | /cards | Crear tarjeta |
| DELETE | /cards/:cardId | Eliminar tarjeta |
| PUT | /cards/:cardId/likes | Agregar Me gusta |
| DELETE | /cards/:cardId/likes | Quitar Me gusta |

Las rutas privadas requieren un token JWT válido.

## Despliegue

El backend se ejecuta en Google Cloud Compute Engine,
administrado por PM2 y publicado mediante Nginx.

La base de datos está alojada en MongoDB Atlas.
