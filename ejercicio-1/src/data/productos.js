const productosIniciales = [
  {
    id: 1,
    nombre: 'Notebook 14"',
    precio: 749990,
    imagen: './images/notebook.svg',
    descripcion: '16 GB RAM, SSD 512 GB y pantalla Full HD.',
  },
  {
    id: 2,
    nombre: 'Teclado Mecánico',
    precio: 69990,
    imagen: './images/teclado.svg',
    descripcion: 'Formato 75%, switches táctiles y cable USB-C.',
  },
  {
    id: 3,
    nombre: 'Mouse Inalámbrico',
    precio: 44990,
    imagen: './images/mouse.svg',
    descripcion: 'Sensor óptico 4000 DPI, Bluetooth y receptor USB.',
  },
  {
    id: 4,
    nombre: 'Monitor 27" IPS',
    precio: 259990,
    imagen: './images/monitor.svg',
    descripcion: 'Resolución QHD 2560x1440, 100 Hz, HDMI y DisplayPort.',
  },
  {
    id: 5,
    nombre: 'Audífonos Bluetooth',
    precio: 119990,
    imagen: './images/audifonos.svg',
    descripcion: 'Cancelación de ruido y micrófono integrado.',
  },
  {
    id: 6,
    nombre: 'Hub USB-C 8 en 1',
    precio: 34990,
    imagen: './images/hub.svg',
    descripcion: 'Salida HDMI 4K, red RJ45, lector SD y carga 100W.',
  },
];

export function formatearCLP(valor) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(valor);
}

export default productosIniciales;
