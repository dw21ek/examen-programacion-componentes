import React from 'react';
import { Link } from 'react-router-dom';
import { formatearCLP } from '../data/productos';

// Componente hijo: recibe el producto por props y avisa al padre al hacer click
function ProductoCard({ producto, onAgregarAlCarrito }) {
  return (
    <div className="producto-card">
      <img src={producto.imagen} alt={producto.nombre} className="producto-img" />
      <h3>{producto.nombre}</h3>
      <p className="producto-desc">{producto.descripcion}</p>
      <p className="producto-precio">{formatearCLP(producto.precio)}</p>
      <div className="producto-acciones">
        <button
          type="button"
          className="btn-primario"
          onClick={() => onAgregarAlCarrito(producto)}
        >
          Agregar al carrito
        </button>
        <Link to={`/producto/${producto.id}`} className="btn-secundario">
          Ver
        </Link>
      </div>
    </div>
  );
}

export default ProductoCard;
