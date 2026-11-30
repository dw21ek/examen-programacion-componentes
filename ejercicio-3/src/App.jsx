import React, { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { cerrarSesion, observarSesion } from './services/authService';
import NavbarBootstrap from './components/NavbarBootstrap';
import FormularioBootstrap from './components/FormularioBootstrap';
import AuthPanel from './components/AuthPanel';
import StoragePanel from './components/StoragePanel';

// HashRouter permite que las rutas funcionen tanto en Netlify como en Cordova
function App() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const desuscribir = observarSesion((user) => setUsuario(user));
    return () => desuscribir();
  }, []);

  return (
    <HashRouter>
      <div className="min-vh-100 bg-light pb-4">
        <NavbarBootstrap usuario={usuario} onCerrarSesion={cerrarSesion} />

        <main className="container">
          <Routes>
            <Route path="/" element={<FormularioBootstrap usuario={usuario} />} />
            <Route path="/auth" element={<AuthPanel usuario={usuario} />} />
            <Route path="/storage" element={<StoragePanel usuario={usuario} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;
