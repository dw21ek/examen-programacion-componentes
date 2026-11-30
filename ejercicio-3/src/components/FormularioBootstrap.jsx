import React, { useEffect, useReducer, useRef, useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import {
  eliminarRegistroBootstrap,
  guardarRegistroBootstrap,
  suscribirRegistrosBootstrap,
} from '../services/firestoreService';

const FORM_INICIAL = {
  nombre: '',
  email: '',
  mensaje: '',
};

function FormularioBootstrap({ usuario }) {
  const [form, setForm] = useState(FORM_INICIAL);
  const [registros, setRegistros] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [alerta, setAlerta] = useState({ tipo: '', texto: '' });
  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  const validator = useRef(
    new SimpleReactValidator({
      className: 'invalid-feedback d-block',
      messages: {
        required: 'El campo :attribute es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'El campo :attribute debe tener al menos :min caracteres.',
        max: 'El campo :attribute no puede superar los :max caracteres.',
      },
    })
  );

  useEffect(() => {
    const unsub = suscribirRegistrosBootstrap(
      (lista) => setRegistros(lista),
      (err) => setAlerta({ tipo: 'danger', texto: err.message })
    );
    return () => unsub();
  }, []);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setAlerta({ tipo: '', texto: '' });

    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate();
      return;
    }

    setEnviando(true);
    try {
      await guardarRegistroBootstrap(form, usuario);
      setAlerta({ tipo: 'success', texto: 'Registro guardado en Firestore.' });
      setForm(FORM_INICIAL);
      validator.current.hideMessages();
      forceUpdate();
    } catch (error) {
      setAlerta({ tipo: 'danger', texto: error.message });
    } finally {
      setEnviando(false);
    }
  };

  const manejarEliminar = async (id) => {
    try {
      await eliminarRegistroBootstrap(id);
    } catch (err) {
      setAlerta({ tipo: 'danger', texto: err.message });
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-7">
        <div className="card mb-4">
          <div className="card-body">
            <h1 className="h4 mb-3">Formulario</h1>

            {alerta.texto && (
              <div className={`alert alert-${alerta.tipo}`}>{alerta.texto}</div>
            )}

            <form onSubmit={manejarSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="bf-nombre" className="form-label">
                  Nombre
                </label>
                <input
                  id="bf-nombre"
                  name="nombre"
                  type="text"
                  className="form-control"
                  value={form.nombre}
                  onChange={manejarCambio}
                />
                {validator.current.message('nombre', form.nombre, 'required|min:3|max:60')}
              </div>

              <div className="mb-3">
                <label htmlFor="bf-email" className="form-label">
                  Correo electrónico
                </label>
                <input
                  id="bf-email"
                  name="email"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={manejarCambio}
                />
                {validator.current.message('correo', form.email, 'required|email')}
              </div>

              <div className="mb-3">
                <label htmlFor="bf-mensaje" className="form-label">
                  Mensaje
                </label>
                <textarea
                  id="bf-mensaje"
                  name="mensaje"
                  rows="3"
                  className="form-control"
                  value={form.mensaje}
                  onChange={manejarCambio}
                />
                {validator.current.message('mensaje', form.mensaje, 'required|min:10|max:300')}
              </div>

              <button type="submit" className="btn btn-primary" disabled={enviando}>
                {enviando ? 'Guardando...' : 'Enviar'}
              </button>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h2 className="h5 mb-3">Registros ({registros.length})</h2>
            {registros.length === 0 ? (
              <p className="text-muted mb-0">Sin registros todavía.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {registros.map((r) => (
                  <li key={r.id} className="list-group-item px-0">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong>{r.nombre}</strong>{' '}
                        <span className="text-muted small">({r.email})</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => manejarEliminar(r.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                    <p className="mb-0 mt-1 small">{r.mensaje}</p>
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

export default FormularioBootstrap;
