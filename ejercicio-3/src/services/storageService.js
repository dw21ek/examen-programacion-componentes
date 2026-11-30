import {
  deleteObject,
  getDownloadURL,
  getMetadata,
  listAll,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import { storage } from '../firebase/config';

const CARPETA_BASE = 'archivos_usuarios';

// Sube un archivo a Firebase Storage notificando el avance en porcentaje
export function subirArchivoStorage(archivo, uidUsuario = 'publico', onProgreso) {
  return new Promise((resolve, reject) => {
    const nombreSeguro = `${Date.now()}_${archivo.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const rutaCompleta = `${CARPETA_BASE}/${uidUsuario}/${nombreSeguro}`;
    const referencia = ref(storage, rutaCompleta);

    const tarea = uploadBytesResumable(referencia, archivo, {
      contentType: archivo.type || 'application/octet-stream',
    });

    tarea.on(
      'state_changed',
      (snapshot) => {
        const progreso = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        if (typeof onProgreso === 'function') {
          onProgreso(progreso);
        }
      },
      (error) => reject(error),
      async () => {
        try {
          const url = await getDownloadURL(tarea.snapshot.ref);
          resolve({
            nombre: archivo.name,
            rutaCompleta,
            url,
            tipo: archivo.type || 'application/octet-stream',
            tamano: archivo.size,
            fecha: new Date().toLocaleString('es-CL'),
          });
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

export async function listarArchivosStorage(uidUsuario = 'publico') {
  const carpetaRef = ref(storage, `${CARPETA_BASE}/${uidUsuario}`);
  const resultado = await listAll(carpetaRef);

  const archivos = await Promise.all(
    resultado.items.map(async (itemRef) => {
      const [url, meta] = await Promise.all([
        getDownloadURL(itemRef),
        getMetadata(itemRef),
      ]);
      return {
        nombre: itemRef.name,
        rutaCompleta: itemRef.fullPath,
        url,
        tipo: meta.contentType || 'application/octet-stream',
        tamano: meta.size || 0,
        fecha: meta.timeCreated
          ? new Date(meta.timeCreated).toLocaleString('es-CL')
          : '',
      };
    })
  );

  return archivos.reverse();
}

export async function eliminarArchivoStorage(rutaCompleta) {
  await deleteObject(ref(storage, rutaCompleta));
}
