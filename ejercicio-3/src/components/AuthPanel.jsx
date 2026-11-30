import React, { useState } from 'react';
import {
  cerrarSesion,
  iniciarSesion,
  registrarUsuario,
  traducirErrorAuth,
} from '../services/authService';

function AuthPanel({ usuario }) {
  const [modo, setModo] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [procesando, setProcesando] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: '', texto: '' });

    if (!email.trim() || password.length < 6) {
      setMensaje({
        tipo: 'danger',
        texto: 'Ingresa un correo válido y contraseña de al menos 6 caracteres.',
      });
      return;
    }

    setProcesando(true);
    try {
      if (modo === 'registro') {
        await registrarUsuario({ email, password });
        setMensaje({ tipo: 'success', texto: 'Usuario registrado.' });
      } else {
        await iniciarSesion({ email, password });
        setMensaje({ tipo: 'success', texto: 'Sesión iniciada.' });
      }
      setPassword('');
    } catch (error) {
      setMensaje({ tipo: 'danger', texto: traducirErrorAuth(error) });
    } finally {
      setProcesando(false);
    }
  };

  const manejarSalir = async () => {
    await cerrarSesion();
    setMensaje({ tipo: 'info', texto: 'Sesión cerrada.' });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card">
          <div className="card-body">
            <h1 className="h4 mb-3">Firebase Auth</h1>

            {mensaje.texto && (
              <div className={`alert alert-${mensaje.tipo}`}>{mensaje.texto}</div>
            )}

            {usuario ? (
              <div>
                <p className="mb-1">
                  Sesión activa: <strong>{usuario.email}</strong>
                </p>
                <p className="text-muted small mb-3">UID: {usuario.uid}</p>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={manejarSalir}
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <>
                <div className="btn-group w-100 mb-3">
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      modo === 'login' ? 'btn-primary' : 'btn-outline-primary'
                    }`}
                    onClick={() => setModo('login')}
                  >
                    Iniciar sesión
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      modo === 'registro' ? 'btn-primary' : 'btn-outline-primary'
                    }`}
                    onClick={() => setModo('registro')}
                  >
                    Registrarse
                  </button>
                </div>

                <form onSubmit={manejarEnvio}>
                  <div className="mb-3">
                    <label htmlFor="auth-email" className="form-label">
                      Correo electrónico
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="auth-password" className="form-label">
                      Contraseña
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={6}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={procesando}
                  >
                    {procesando
                      ? 'Procesando...'
                      : modo === 'registro'
                      ? 'Crear cuenta'
                      : 'Ingresar'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPanel;
