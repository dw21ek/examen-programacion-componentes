import React from 'react';
import { formatearCLP } from '../data/productos';

function Carrito({ items, onIncrementar, onDisminuir, onEliminar, onVaciar }) {
  const total = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <aside className="carrito">
      <h2>Carrito ({items.reduce((acc, i) => acc + i.cantidad, 0)})</h2>

      {items.length === 0 ? (
        <p className="vacio">El carrito está vacío.</p>
      ) : (
        <>
          <ul className="carrito-lista">
            {items.map((item) => (
              <li key={item.id} className="carrito-item">
                <div>
                  <strong>{item.nombre}</strong>
                  <div className="carrito-precio">
                    {formatearCLP(item.precio)} x {item.cantidad} ={' '}
                    <strong>{formatearCLP(item.precio * item.cantidad)}</strong>
                  </div>
                </div>

                <div className="carrito-controles">
                  <button type="button" onClick={() => onDisminuir(item.id)}>
                    -
                  </button>
                  <span>{item.cantidad}</span>
                  <button type="button" onClick={() => onIncrementar(item)}>
                    +
                  </button>
                  <button
                    type="button"
                    className="btn-quitar"
                    onClick={() => onEliminar(item.id)}
                  >
                    x
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="carrito-total">
            <span>Total:</span>
            <strong>{formatearCLP(total)}</strong>
          </div>

          <button type="button" className="btn-vaciar" onClick={onVaciar}>
            Vaciar carrito
          </button>
        </>
      )}
    </aside>
  );
}

export default Carrito;
