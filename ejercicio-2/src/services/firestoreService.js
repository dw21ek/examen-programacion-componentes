import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';

export const COLECCION_SOLICITUDES = 'solicitudes_clientes';

export async function guardarSolicitud(datos) {
  const referencia = await addDoc(collection(db, COLECCION_SOLICITUDES), {
    nombre: datos.nombre.trim(),
    email: datos.email.trim().toLowerCase(),
    telefono: datos.telefono.trim(),
    mensaje: datos.mensaje.trim(),
    fechaCreacion: serverTimestamp(),
  });

  return referencia.id;
}

// Suscripcion en tiempo real a los documentos ordenados por fecha
export function suscribirSolicitudes(onData, onError) {
  const consulta = query(
    collection(db, COLECCION_SOLICITUDES),
    orderBy('fechaCreacion', 'desc')
  );

  return onSnapshot(
    consulta,
    (snapshot) => {
      const lista = snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));
      onData(lista);
    },
    (error) => {
      if (typeof onError === 'function') {
        onError(error);
      }
    }
  );
}

export async function eliminarSolicitud(idDocumento) {
  await deleteDoc(doc(db, COLECCION_SOLICITUDES, idDocumento));
}
