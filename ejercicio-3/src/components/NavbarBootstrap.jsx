import React from 'react';
import { NavLink } from 'react-router-dom';

function NavbarBootstrap({ usuario, onCerrarSesion }) {
  return (
    <nav className="navbar navbar-expand-sm navbar-dark bg-dark mb-4">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          TiendaTech
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Menú"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Formulario
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/auth">
                Auth
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/storage">
                Storage
              </NavLink>
            </li>
          </ul>

          {usuario && (
            <div className="d-flex align-items-center gap-2">
              <span className="text-light small">{usuario.email}</span>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={onCerrarSesion}
              >
                Salir
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavbarBootstrap;
