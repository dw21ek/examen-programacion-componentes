# Ejercicio 2 - Formulario con Validacion y Firestore

Proyecto en React + Vite para el Ejercicio 2 del examen de Programación de Componentes.

- Demo en vivo (Netlify): https://formulario-edwin.netlify.app/

## Que incluye

- `src/components/FormularioSolicitud.jsx`: formulario controlado (nombre, correo, teléfono y mensaje) validado con `simple-react-validator`.
- `src/firebase/config.js`: configuración de Firebase mediante variables de entorno `.env`.
- `src/services/firestoreService.js`: guardado (`addDoc`), consulta en tiempo real (`onSnapshot`) y eliminación (`deleteDoc`) en la colección `solicitudes_clientes` de Cloud Firestore.
- `src/components/ListaRegistros.jsx`: listado de registros guardados en Firestore.

## Variables de entorno

Crear `.env` a partir de `.env.example` con las credenciales de Firebase Console (`VITE_FIREBASE_*`).

## Ejecucion

```bash
cd ejercicio-2
npm install
npm run dev
```

Compilación:

```bash
npm run build
```
