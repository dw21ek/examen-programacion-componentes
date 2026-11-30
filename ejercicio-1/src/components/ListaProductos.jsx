import React, { Component } from 'react';
import productosIniciales from '../data/productos';
import ProductoCard from './ProductoCard';
import Carrito from './Carrito';

const STORAGE_KEY = 'ej1_carrito';

// Componente padre (clase): maneja productos y carrito con this.setState y ciclo de vida
class ListaProductos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: productosIniciales,
      carrito: [],
    };

    this.agregarAlCarrito = this.agregarAlCarrito.bind(this);
    this.disminuirCantidad = this.disminuirCantidad.bind(this);
    this.eliminarDelCarrito = this.eliminarDelCarrito.bind(this);
    this.vaciarCarrito = this.vaciarCarrito.bind(this);
  }

  componentDidMount() {
    try {
      const guardado = localStorage.getItem(STORAGE_KEY);
      if (guardado) {
        const items = JSON.parse(guardado);
        if (Array.isArray(items)) {
          this.setState({ carrito: items });
        }
      }
    } catch {
      // mantener carrito vacio si falla la lectura
    }
  }

  componentDidUpdate(_prevProps, prevState) {
    if (prevState.carrito !== this.state.carrito) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.carrito));
      } catch {
        // ignorar errores de almacenamiento
      }
    }
  }

  agregarAlCarrito(producto) {
    const { carrito } = this.state;
    const existe = carrito.find((item) => item.id === producto.id);

    const nuevoCarrito = existe
      ? carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      : [...carrito, { ...producto, cantidad: 1 }];

    this.setState({ carrito: nuevoCarrito });
  }

  disminuirCantidad(id) {
    const nuevoCarrito = this.state.carrito
      .map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
      )
      .filter((item) => item.cantidad > 0);

    this.setState({ carrito: nuevoCarrito });
  }

  eliminarDelCarrito(id) {
    const nuevoCarrito = this.state.carrito.filter((item) => item.id !== id);
    this.setState({ carrito: nuevoCarrito });
  }

  vaciarCarrito() {
    this.setState({ carrito: [] });
  }

  render() {
    const { productos, carrito } = this.state;

    return (
      <div className="tienda-layout">
        <section>
          <h1>Productos</h1>
          <div className="productos-grid">
            {productos.map((producto) => (
              <ProductoCard
                key={producto.id}
                producto={producto}
                onAgregarAlCarrito={this.agregarAlCarrito}
              />
            ))}
          </div>
        </section>

        <Carrito
          items={carrito}
          onIncrementar={this.agregarAlCarrito}
          onDisminuir={this.disminuirCantidad}
          onEliminar={this.eliminarDelCarrito}
          onVaciar={this.vaciarCarrito}
        />
      </div>
    );
  }
}

export default ListaProductos;
