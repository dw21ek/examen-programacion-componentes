import React, { useEffect, useState } from 'react';
import {
  eliminarSolicitud,
  suscribirSolicitudes,
} from './services/firestoreService';
import FormularioSolicitud from './components/FormularioSolicitud';
import ListaRegistros from './components/ListaRegistros';

function App() {
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const desuscribir = suscribirSolicitudes(
      (lista) => {
        setRegistros(lista);
        setCargando(false);
        setError('');
      },
      (err) => {
        setCargando(false);
        setError(err.message);
      }
    );

    return () => desuscribir();
  }, []);

  const manejarEliminar = async (id) => {
    try {
      await eliminarSolicitud(id);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="contenedor">
      <h1>Formulario con Firestore</h1>
      <FormularioSolicitud />
      <ListaRegistros
        registros={registros}
        cargando={cargando}
        error={error}
        onEliminar={manejarEliminar}
      />
    </main>
  );
}

export default App;
