import React, { useEffect, useState } from 'react';
import {
  eliminarArchivoStorage,
  listarArchivosStorage,
  subirArchivoStorage,
} from '../services/storageService';

const TAMANO_MAX_MB = 5;

function StoragePanel({ usuario }) {
  const [archivo, setArchivo] = useState(null);
  const [progreso, setProgreso] = useState(0);
  const [subiendo, setSubiendo] = useState(false);
  const [archivos, setArchivos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState({ tipo: '', texto: '' });

  const uidActual = usuario?.uid || 'publico';

  useEffect(() => {
    let activo = true;
    setCargando(true);
    listarArchivosStorage(uidActual)
      .then((lista) => {
        if (activo) {
          setArchivos(lista);
          setCargando(false);
        }
      })
      .catch((err) => {
        if (activo) {
          setCargando(false);
          setAlerta({ tipo: 'danger', texto: err.message });
        }
      });

    return () => {
      activo = false;
    };
  }, [uidActual]);

  const manejarSeleccion = (e) => {
    const file = e.target.files?.[0];
    setAlerta({ tipo: '', texto: '' });
    setProgreso(0);

    if (!file) {
      setArchivo(null);
      return;
    }

    if (file.size > TAMANO_MAX_MB * 1024 * 1024) {
      setAlerta({ tipo: 'danger', texto: `Máximo ${TAMANO_MAX_MB} MB.` });
      e.target.value = '';
      return;
    }

    setArchivo(file);
  };

  const manejarSubida = async (e) => {
    e.preventDefault();
    if (!archivo) return;

    setSubiendo(true);
    setProgreso(0);
    setAlerta({ tipo: '', texto: '' });

    try {
      const nuevo = await subirArchivoStorage(archivo, uidActual, setProgreso);
      setArchivos((prev) => [nuevo, ...prev]);
      setAlerta({ tipo: 'success', texto: 'Archivo subido a Firebase Storage.' });
      setArchivo(null);
      e.target.reset();
    } catch (error) {
      setAlerta({ tipo: 'danger', texto: error.message });
    } finally {
      setSubiendo(false);
    }
  };

  const manejarEliminar = async (item) => {
    try {
      await eliminarArchivoStorage(item.rutaCompleta);
      setArchivos((prev) =>
        prev.filter((a) => a.rutaCompleta !== item.rutaCompleta)
      );
    } catch (error) {
      setAlerta({ tipo: 'danger', texto: error.message });
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-7">
        <div className="card mb-4">
          <div className="card-body">
            <h1 className="h4 mb-3">Firebase Storage</h1>

            {alerta.texto && (
              <div className={`alert alert-${alerta.tipo}`}>{alerta.texto}</div>
            )}

            <form onSubmit={manejarSubida}>
              <div className="mb-3">
                <label htmlFor="archivo-input" className="form-label">
                  Seleccionar archivo (máx. {TAMANO_MAX_MB} MB)
                </label>
                <input
                  id="archivo-input"
                  type="file"
                  className="form-control"
                  onChange={manejarSeleccion}
                  disabled={subiendo}
                />
              </div>

              {progreso > 0 && (
                <div className="progress mb-3">
                  <div
                    className="progress-bar"
                    style={{ width: `${progreso}%` }}
                  >
                    {progreso}%
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={subiendo || !archivo}
              >
                {subiendo ? 'Subiendo...' : 'Subir archivo'}
              </button>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h2 className="h5 mb-3">Archivos ({archivos.length})</h2>
            {cargando ? (
              <p className="text-muted mb-0">Cargando...</p>
            ) : archivos.length === 0 ? (
              <p className="text-muted mb-0">No hay archivos subidos.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {archivos.map((item) => (
                  <li
                    key={item.rutaCompleta}
                    className="list-group-item px-0 d-flex justify-content-between align-items-center gap-2"
                  >
                    <div className="text-truncate">
                      {item.tipo?.startsWith('image/') && (
                        <img
                          src={item.url}
                          alt={item.nombre}
                          className="storage-thumb me-2 rounded"
                        />
                      )}
                      <a href={item.url} target="_blank" rel="noreferrer">
                        {item.nombre}
                      </a>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => manejarEliminar(item)}
                    >
                      Eliminar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoragePanel;
