import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productosIniciales, { formatearCLP } from '../data/productos';

function DetalleProducto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const producto = productosIniciales.find((p) => p.id === Number(id));

  if (!producto) {
    return (
      <div className="detalle">
        <p>Producto no encontrado.</p>
        <button type="button" className="btn-secundario" onClick={() => navigate('/')}>
          Volver
        </button>
      </div>
    );
  }

  return (
    <div className="detalle">
      <button type="button" className="btn-secundario" onClick={() => navigate('/')}>
        Volver al catálogo
      </button>
      <div className="detalle-contenido">
        <img src={producto.imagen} alt={producto.nombre} className="detalle-img" />
        <div>
          <h1>{producto.nombre}</h1>
          <p className="producto-precio">{formatearCLP(producto.precio)}</p>
          <p>{producto.descripcion}</p>
        </div>
      </div>
    </div>
  );
}

export default DetalleProducto;
