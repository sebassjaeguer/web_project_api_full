# Frontend — Alrededor de los EE. UU.

## Descripción

Aplicación desarrollada con React y Vite como parte del
Proyecto 19 del programa de Desarrollo Web de TripleTen.

Permite registrar usuarios, iniciar sesión, administrar
perfiles y crear una colección de tarjetas de lugares.

## Funcionalidades

- Registro e inicio de sesión.
- Protección de rutas.
- Edición de nombre y descripción del perfil.
- Actualización del avatar.
- Creación y eliminación de tarjetas.
- Agregar y quitar Me gusta.
- Visualización de imágenes.
- Ventanas emergentes y formularios con validación.
- Comunicación con una API REST.
- Persistencia de información mediante el backend.

## Tecnologías

- React
- Vite
- JavaScript
- HTML5
- CSS3
- Metodología BEM

## Instalación

```bash
npm ci
```

## Configuración

Crear un archivo `.env` con la dirección de la API:

```env
VITE_API_URL=http://localhost:3000
```

Para producción, utilizar la dirección pública del backend.

## Ejecución en desarrollo

```bash
npm run dev
```

## Compilación para producción

```bash
npm run build
```

Los archivos generados se almacenan en la carpeta `dist`.

## Aplicación publicada

http://35.208.212.231

## Despliegue

El frontend se compila con Vite y sus archivos estáticos
se sirven mediante Nginx en Google Cloud Compute Engine.
