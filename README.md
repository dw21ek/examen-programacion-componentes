# Examen - Programacion de Componentes

**Autor:** Edwin (`edwincondon@gmail.com`)  
**Asignatura:** Programación de Componentes (IPLACEX)  
**Repositorio GitHub:** https://github.com/dw21ek/examen-programacion-componentes  
**Despliegues en Netlify:**
- Ejercicio 1 (Catálogo y Carrito): https://catalogo-edwin.netlify.app/
- Ejercicio 2 (Formulario y Firestore): https://formulario-edwin.netlify.app/
- Ejercicio 3 (Bootstrap, Auth, Storage y APK): https://tiendatech-edwin.netlify.app/

Repositorio con los tres proyectos desarrollados para el examen final, separados por carpeta para evaluar cada ejercicio de manera independiente.

## Contenido del repositorio

- **`ejercicio-1/`**: Aplicación React con catálogo de productos y carrito de compras. Implementa componente padre de clase (`ListaProductos.jsx`) con `this.state`, `this.setState({})` y ciclo de vida (`componentDidMount`, `componentDidUpdate`), componente hijo funcional (`ProductoCard.jsx`), listado con `map()`, comunicación padre-hijo mediante `props` y callbacks, y enrutamiento con `react-router-dom` (`/`, `/producto/:id`).
- **`ejercicio-2/`**: Formulario controlado en React validado con `simple-react-validator` conectado a Firebase Cloud Firestore (`addDoc`, `onSnapshot`, `deleteDoc`) sobre la colección `solicitudes_clientes`.
- **`ejercicio-3/`**: Aplicación estilizada con Bootstrap 5 con formulario validado en Firestore, autenticación con Firebase Auth (registro, login y logout), carga/listado/borrado de archivos con Firebase Storage y compilación a APK Android firmado mediante Apache Cordova, Gradle y Android SDK.
- **`docs/`**: Captura de verificación del APK firmado en el emulador Android API 36.

## Requisitos previos

- Node.js 20 o superior y npm
- Git
- Para generar el APK en `ejercicio-3`: Android Studio (JDK 21 / Android SDK), Gradle y Apache Cordova (`npm install -g cordova`)

## Instalacion y ejecucion local

```bash
# Ejercicio 1
cd ejercicio-1 && npm install && npm run dev

# Ejercicio 2
cd ejercicio-2 && npm install && npm run dev

# Ejercicio 3
cd ejercicio-3 && npm install && npm run dev
```

Compilación estática (`dist/`):

```bash
npm run build
```

## Configuracion de Firebase (Ejercicios 2 y 3)

Crear `.env` en `ejercicio-2/` y `ejercicio-3/` tomando como base `.env.example`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Servicios habilitados en Firebase Console (`tiendatech-exacomp`):
- **Firestore Database** (`solicitudes_clientes` y `registros_clientes`)
- **Authentication** (Correo electrónico / Contraseña)
- **Storage** (`archivos_usuarios/`)

## Despliegue en Netlify

Cada carpeta incluye su propio `netlify.toml` (`command = "npm run build"`, `publish = "dist"` y redirección SPA hacia `index.html`). Al importar el repositorio en Netlify se selecciona el *Base directory* correspondiente (`ejercicio-1`, `ejercicio-2` o `ejercicio-3`) y en los ejercicios 2 y 3 se cargan las variables `VITE_FIREBASE_*`.

## Compilacion, firma y prueba del APK (Ejercicio 3)

El script `ejercicio-3/scripts/build-and-sign-apk.ps1` automatiza el flujo completo:

1. Compila React (`vite build` con `base: './'`).
2. Copia `dist/` a `cordova-app/www/` e inyecta `cordova.js`.
3. Compila los APKs con Cordova y Gradle (`debug` y `release` con `--packageType=apk`).
4. Genera el keystore con `keytool`, alinea con `zipalign -f -v 4`, firma con `apksigner` (esquemas v2 y v3, RSA 2048) y verifica la firma.

```powershell
cd ejercicio-3
powershell -ExecutionPolicy Bypass -File .\scripts\build-and-sign-apk.ps1
```

Salida en `ejercicio-3/apk/`:
- `app-debug.apk`
- `app-release-signed.apk` (`com.edwin.exacomp`, `v1.0.0`, `targetSdk 36`)

Prueba por ADB:

```powershell
adb devices
adb install -r .\ejercicio-3\apk\app-release-signed.apk
adb shell am start -n com.edwin.exacomp/.MainActivity
```

### Prueba en emulador Android (API 36)

![APK ejecutandose en emulador Android](./docs/evidencia-apk-emulador.png)
