# Ejercicio 3 - Bootstrap, Firebase Auth/Storage y APK Cordova

Proyecto en React + Vite estilizado con Bootstrap 5, conectado a Firebase (Firestore, Auth y Storage) y empaquetado como APK Android con Apache Cordova y Gradle.

- Demo en vivo (Netlify): https://tiendatech-edwin.netlify.app/

## Que incluye

- `src/components/NavbarBootstrap.jsx`: barra de navegación Bootstrap con acceso a Formulario, Auth y Storage.
- `src/components/FormularioBootstrap.jsx`: formulario estilizado con Bootstrap 5, validado con `simple-react-validator` y guardado en Firestore.
- `src/components/AuthPanel.jsx` y `src/services/authService.js`: registro, inicio y cierre de sesión con Firebase Auth.
- `src/components/StoragePanel.jsx` y `src/services/storageService.js`: subida de archivos con barra de progreso (`uploadBytesResumable`), listado (`listAll`) y borrado (`deleteObject`) en Firebase Storage.
- `cordova-app/`, `scripts/build-and-sign-apk.ps1` y `apk/`: configuración Cordova, script de compilación/firma y APKs generados.

## Ejecucion web

```bash
cd ejercicio-3
npm install
npm run dev
```

## Compilacion y firma de APK

```powershell
cd ejercicio-3
powershell -ExecutionPolicy Bypass -File .\scripts\build-and-sign-apk.ps1
```
