# Tripleten web_project_api_full
# Alrededor de los EE. UU. — Proyecto 19

## Descripción

Aplicación web full stack desarrollada como parte del programa
de Desarrollo Web de TripleTen.

Permite registrar usuarios, iniciar sesión y administrar perfiles
y tarjetas de lugares.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Protección de rutas privadas.
- Edición de nombre, descripción y avatar del usuario.
- Creación y eliminación de tarjetas.
- Agregar y quitar Me gusta.
- Visualización de imágenes.
- Persistencia de información en MongoDB Atlas.
- Validación de datos y manejo de errores.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- HTML5
- CSS3
- Metodología BEM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

### Despliegue
- Google Cloud Compute Engine
- Ubuntu
- Nginx
- PM2
- MongoDB Atlas
- HTTPS
- Let's Encrypt (certificados SSL)

## Estructura del proyecto

- frontend/: aplicación React.
- backend/: API REST desarrollada con Express.

## Aplicación publicada

Frontend: https://around-tripleten.duckdns.org

Backend (API REST): https://around-tripleten-api.duckdns.org

## Instalación local

Instalar las dependencias del backend:

cd backend
npm install

Instalar las dependencias del frontend:

cd ../frontend
npm install

## Ejecución local

Backend:

cd backend
npm run dev

Frontend:

cd frontend
npm run dev

Para ejecutar el backend es necesario configurar las
variables de entorno MONGO_URL y JWT_SECRET.

El frontend utiliza VITE_API_URL para indicar la dirección
del servidor de la API.

## Estado del proyecto

Aplicación desplegada y probada con las operaciones
de registro, inicio de sesión, edición de perfil,
creación y eliminación de tarjetas y Me gusta.
