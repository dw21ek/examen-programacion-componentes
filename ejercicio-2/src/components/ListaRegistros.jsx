import React from 'react';

function ListaRegistros({ registros, cargando, error, onEliminar }) {
  return (
    <section className="caja">
      <h2>Registros en Firestore ({registros.length})</h2>

      {error && <p className="aviso aviso-error">{error}</p>}

      {cargando ? (
        <p className="texto-suave">Cargando...</p>
      ) : registros.length === 0 ? (
        <p className="texto-suave">Sin registros todavía.</p>
      ) : (
        <ul className="lista-registros">
          {registros.map((reg) => (
            <li key={reg.id} className="registro-item">
              <div className="registro-cabecera">
                <strong>{reg.nombre}</strong>
                <button
                  type="button"
                  className="btn-eliminar"
                  onClick={() => onEliminar(reg.id)}
                >
                  Eliminar
                </button>
              </div>
              <div className="registro-datos">
                {reg.email} | {reg.telefono}
              </div>
              <p className="registro-mensaje">{reg.mensaje || reg.comentarios}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaRegistros;
