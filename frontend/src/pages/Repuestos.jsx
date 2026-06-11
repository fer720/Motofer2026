import { useEffect, useState } from 'react';
import api from '../services/api';
import { useCarrito } from '../context/CarritoContext';

function Repuestos() {
  const [repuestos, setRepuestos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [precioMax, setPrecioMax] = useState(500000);
  const [cantidades, setCantidades] = useState({});
  const [mensajes, setMensajes] = useState({});
  const { agregar, setAbierto } = useCarrito();

  useEffect(() => {
    api.get('/repuestos/').then(res => setRepuestos(res.data));
    api.get('/repuestos/categorias/').then(res => setCategorias(res.data));
  }, []);

  const repuestosFiltrados = repuestos
    .filter(r => filtro ? r.categoria_nombre === filtro : true)
    .filter(r => busqueda ? r.nombre.toLowerCase().includes(busqueda.toLowerCase()) : true)
    .filter(r => parseFloat(r.precio) <= precioMax);

  const handleCantidad = (id, valor, max) => {
    const num = Math.max(1, Math.min(Number(valor), max));
    setCantidades(prev => ({ ...prev, [id]: num }));
  };

  const handleAgregar = (r) => {
    const cantidad = cantidades[r.id] || 1;
    const exito = agregar({ id: r.id, nombre: r.nombre, precio: parseFloat(r.precio), tipo: 'repuesto', stock: r.stock }, cantidad);
    if (exito) {
      setAbierto(true);
      setMensajes(prev => ({ ...prev, [r.id]: null }));
    } else {
      setMensajes(prev => ({ ...prev, [r.id]: 'Stock máximo alcanzado' }));
      setTimeout(() => setMensajes(prev => ({ ...prev, [r.id]: null })), 3000);
    }
  };

  return (
    <>
      <div className="page-header">
        <h1>Repuestos</h1>
      </div>
      <div className="filters">
        <input type="text" placeholder="Buscar repuesto..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select onChange={e => setFiltro(e.target.value)} value={filtro}>
          <option value="">Todas las categorías</option>
          {categorias.map(c => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
        </select>
      </div>
      <div style={{ padding: '0 1.5rem 1rem' }}>
        <label style={{ fontSize: '13px', color: '#555' }}>
          Precio máximo: <strong style={{ color: '#1C6BF5' }}>${precioMax.toLocaleString('es-CO')}</strong>
        </label>
        <input
          type="range"
          min={0}
          max={500000}
          step={10000}
          value={precioMax}
          onChange={e => setPrecioMax(Number(e.target.value))}
          style={{ width: '100%', marginTop: '6px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#999' }}>
          <span>$0</span><span>$500.000</span>
        </div>
      </div>
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="grid">
          {repuestosFiltrados.length === 0
            ? <p className="empty">No hay repuestos con esos filtros.</p>
            : repuestosFiltrados.map(r => (
              <div key={r.id} className="card">
                <div className="card-body">
                  <h3>{r.nombre}</h3>
                  <p className="subtitle">{r.categoria_nombre}</p>
                  <p className="subtitle" style={{ color: r.stock === 0 ? '#e63946' : '#6b8099' }}>
                    {r.stock === 0 ? 'Agotado' : `Stock: ${r.stock} unidades`}
                  </p>
                  <p className="price">${Number(r.precio).toLocaleString('es-CO')}</p>
                  {mensajes[r.id] && (
                    <p style={{ color: '#e63946', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: '600' }}>
                      {mensajes[r.id]}
                    </p>
                  )}
                  {r.stock > 0 ? (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.75rem 0' }}>
                        <button onClick={() => handleCantidad(r.id, (cantidades[r.id] || 1) - 1, r.stock)}
                          style={{ width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #d4e3f5', background: '#ebf2fb', cursor: 'pointer', fontWeight: '700' }}>−</button>
                        <span style={{ fontWeight: '600', minWidth: '24px', textAlign: 'center' }}>{cantidades[r.id] || 1}</span>
                        <button onClick={() => handleCantidad(r.id, (cantidades[r.id] || 1) + 1, r.stock)}
                          style={{ width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #d4e3f5', background: '#ebf2fb', cursor: 'pointer', fontWeight: '700' }}>+</button>
                      </div>
                      <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => handleAgregar(r)}>
                        + Agregar al carrito
                      </button>
                    </>
                  ) : (
                    <button disabled style={{ width: '100%', marginTop: '0.75rem', padding: '0.65rem', borderRadius: '8px', background: '#d4e3f5', color: '#8a9bb5', border: 'none', fontWeight: '600' }}>
                      Agotado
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

export default Repuestos
