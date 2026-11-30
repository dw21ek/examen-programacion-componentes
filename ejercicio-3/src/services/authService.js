import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase/config';

// Mensajes en espanol para errores comunes de Firebase Auth
export function traducirErrorAuth(error) {
  const codigo = error?.code || '';
  const mapa = {
    'auth/email-already-in-use': 'Este correo ya está registrado.',
    'auth/invalid-email': 'El correo ingresado no es válido.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/user-not-found': 'No existe una cuenta con ese correo.',
    'auth/wrong-password': 'La contraseña ingresada es incorrecta.',
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
  };
  return mapa[codigo] || error?.message || 'Error al autenticar.';
}

export async function registrarUsuario({ email, password }) {
  const credencial = await createUserWithEmailAndPassword(auth, email, password);
  return credencial.user;
}

export async function iniciarSesion({ email, password }) {
  const credencial = await signInWithEmailAndPassword(auth, email, password);
  return credencial.user;
}

export async function cerrarSesion() {
  await signOut(auth);
}

export function observarSesion(callback) {
  return onAuthStateChanged(auth, callback);
}
