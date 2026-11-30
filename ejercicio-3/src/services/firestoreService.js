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

const COLECCION = 'registros_clientes';

export async function guardarRegistroBootstrap(datos, usuario) {
  const refDoc = await addDoc(collection(db, COLECCION), {
    ...datos,
    usuarioEmail: usuario?.email || 'anonimo',
    usuarioUid: usuario?.uid || null,
    fechaCreacion: serverTimestamp(),
  });
  return refDoc.id;
}

export function suscribirRegistrosBootstrap(onData, onError) {
  const consulta = query(collection(db, COLECCION), orderBy('fechaCreacion', 'desc'));
  return onSnapshot(
    consulta,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    (err) => {
      if (typeof onError === 'function') onError(err);
    }
  );
}

export async function eliminarRegistroBootstrap(id) {
  await deleteDoc(doc(db, COLECCION, id));
}
