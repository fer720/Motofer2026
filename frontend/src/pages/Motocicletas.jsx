import { useEffect, useState } from 'react';
import api from '../services/api';
import { useCarrito } from '../context/CarritoContext';

function Motocicletas() {
  const [motos, setMotos] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [filtroMarca, setFiltroMarca] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [precioMax, setPrecioMax] = useState(30000000);
  const [mensajes, setMensajes] = useState({});
  const { agregar, setAbierto } = useCarrito();

  useEffect(() => {
    api.get('/motocicletas/').then(res => setMotos(res.data));
    api.get('/marcas/').then(res => setMarcas(res.data));
  }, []);

  const motosFiltradas = motos.filter(m => {
    const coincideMarca = filtroMarca ? m.marca_nombre === filtroMarca : true;
    const coincideBusqueda = busqueda
      ? m.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        m.marca_nombre.toLowerCase().includes(busqueda.toLowerCase())
      : true;
    const coincidePrecio = parseFloat(m.precio) <= precioMax;
    return coincideMarca && coincideBusqueda && coincidePrecio;
  });

  const handleAgregar = (m) => {
    const exito = agregar({ id: m.id, nombre: m.nombre, precio: parseFloat(m.precio), tipo: 'moto', stock: 1 });
    if (exito) {
      setAbierto(true);
      setMensajes(prev => ({ ...prev, [m.id]: null }));
    } else {
      setMensajes(prev => ({ ...prev, [m.id]: 'Ya agregaste esta moto al carrito' }));
      setTimeout(() => setMensajes(prev => ({ ...prev, [m.id]: null })), 3000);
    }
  };

  return (
    <>
      <div className="page-header">
        <h1>Motocicletas</h1>
      </div>
      <div className="filters">
        <input
          type="text"
          placeholder="Buscar por nombre o marca..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #ccc', fontSize: '14px', minWidth: '220px' }}
        />
        <select onChange={e => setFiltroMarca(e.target.value)} value={filtroMarca}>
          <option value="">Todas las marcas</option>
          {marcas.map(m => <option key={m.id} value={m.nombre}>{m.nombre}</option>)}
        </select>
      </div>
      <div style={{ padding: '0 1.5rem 1rem' }}>
        <label style={{ fontSize: '13px', color: '#555' }}>
          Precio maximo: <strong style={{ color: '#1C6BF5' }}>${precioMax.toLocaleString('es-CO')}</strong>
        </label>
        <input
          type="range"
          min={0}
          max={30000000}
          step={500000}
          value={precioMax}
          onChange={e => setPrecioMax(Number(e.target.value))}
          style={{ width: '100%', marginTop: '6px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#999' }}>
          <span>$0</span><span>$30.000.000</span>
        </div>
      </div>
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="grid">
          {motosFiltradas.length === 0
            ? <p className="empty">No hay motocicletas con esos filtros.</p>
            : motosFiltradas.map(moto => (
              <div key={moto.id} className="card">
                {moto.imagen_url && <img src={moto.imagen_url} alt={moto.nombre} />}
                <div className="card-body">
                  <h3>{moto.nombre}</h3>
                  <p className="subtitle">{moto.marca_nombre} — {moto.cilindraje}cc</p>
                  <p className="subtitle">{moto.descripcion}</p>
                  <p className="subtitle" style={{ color: moto.disponible ? '#6b8099' : '#e63946' }}>
                    {moto.disponible ? 'Disponible' : 'No disponible'}
                  </p>
                  <p className="price">${Number(moto.precio).toLocaleString('es-CO')}</p>
                  {mensajes[moto.id] && (
                    <p style={{ color: '#e63946', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: '600' }}>
                      {mensajes[moto.id]}
                    </p>
                  )}
                  {moto.disponible ? (
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem' }} onClick={() => handleAgregar(moto)}>
                      + Agregar al carrito
                    </button>
                  ) : (
                    <button disabled style={{ width: '100%', marginTop: '0.75rem', padding: '0.65rem', borderRadius: '8px', background: '#d4e3f5', color: '#8a9bb5', border: 'none', fontWeight: '600' }}>
                      No disponible
                    </button>
                  )}
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </>
  );
}

export default Motocicletas
