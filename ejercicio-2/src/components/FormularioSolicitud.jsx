import React, { useReducer, useRef, useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { guardarSolicitud } from '../services/firestoreService';

const ESTADO_INICIAL = {
  nombre: '',
  email: '',
  telefono: '',
  mensaje: '',
};

// Formulario validado con simple-react-validator y guardado en Firestore
function FormularioSolicitud() {
  const [formulario, setFormulario] = useState(ESTADO_INICIAL);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState({ tipo: '', texto: '' });
  const [, forzarRender] = useReducer((x) => x + 1, 0);

  const validator = useRef(
    new SimpleReactValidator({
      className: 'error-texto',
      messages: {
        required: 'El campo :attribute es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        phone: 'Ingresa un número de teléfono válido.',
        min: 'El campo :attribute debe tener al menos :min caracteres.',
        max: 'El campo :attribute no puede superar los :max caracteres.',
      },
    })
  );

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setAviso({ tipo: '', texto: '' });

    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forzarRender();
      return;
    }

    setEnviando(true);
    try {
      await guardarSolicitud(formulario);
      setAviso({ tipo: 'ok', texto: 'Datos guardados en Firestore.' });
      setFormulario(ESTADO_INICIAL);
      validator.current.hideMessages();
      forzarRender();
    } catch (error) {
      setAviso({ tipo: 'error', texto: `Error al guardar: ${error.message}` });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={manejarEnvio} noValidate className="caja">
      <h2>Nuevo registro</h2>

      {aviso.texto && <p className={`aviso aviso-${aviso.tipo}`}>{aviso.texto}</p>}

      <div className="campo">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          value={formulario.nombre}
          onChange={manejarCambio}
        />
        {validator.current.message('nombre', formulario.nombre, 'required|min:3|max:60')}
      </div>

      <div className="campo">
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formulario.email}
          onChange={manejarCambio}
        />
        {validator.current.message('correo', formulario.email, 'required|email')}
      </div>

      <div className="campo">
        <label htmlFor="telefono">Teléfono</label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          value={formulario.telefono}
          onChange={manejarCambio}
        />
        {validator.current.message('teléfono', formulario.telefono, 'required|phone')}
      </div>

      <div className="campo">
        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows="3"
          value={formulario.mensaje}
          onChange={manejarCambio}
        />
        {validator.current.message('mensaje', formulario.mensaje, 'required|min:10|max:300')}
      </div>

      <button type="submit" className="btn-enviar" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Guardar en Firestore'}
      </button>
    </form>
  );
}

export default FormularioSolicitud;
