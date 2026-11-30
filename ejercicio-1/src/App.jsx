import React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import ListaProductos from './components/ListaProductos';
import DetalleProducto from './pages/DetalleProducto';

function App() {
  return (
    <HashRouter>
      <header className="header">
        <div className="contenedor header-inner">
          <Link to="/" className="logo">
            Tienda React
          </Link>
        </div>
      </header>

      <main className="contenedor">
        <Routes>
          <Route path="/" element={<ListaProductos />} />
          <Route path="/producto/:id" element={<DetalleProducto />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </HashRouter>
  );
}

export default App;
