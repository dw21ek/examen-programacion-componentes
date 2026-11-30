# Ejercicio 1 - Catalogo de Productos y Carrito

Proyecto en React + Vite correspondiente al Ejercicio 1 del examen de Programación de Componentes.

- Demo en vivo (Netlify): https://catalogo-edwin.netlify.app/

## Que incluye

- `src/components/ListaProductos.jsx`: componente de clase que maneja el listado de productos y el estado del carrito con `this.setState({})`, además de `componentDidMount` y `componentDidUpdate` para persistencia en `localStorage`.
- `src/components/ProductoCard.jsx`: componente funcional hijo que recibe el producto por `props` y envía la acción de compra al padre mediante callback.
- `src/components/Carrito.jsx`: muestra los ítems agregados usando `map()`, controles de cantidad, total y vaciado.
- `src/pages/DetalleProducto.jsx`: vista de detalle con parámetro `/producto/:id` usando `react-router-dom`.

## Ejecucion

```bash
cd ejercicio-1
npm install
npm run dev
```

Compilación:

```bash
npm run build
```
