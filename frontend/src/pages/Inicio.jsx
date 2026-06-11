import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const palabrasServicio = ['aceite', 'freno', 'llanta', 'mantenimiento', 'diagnostico', 'diagnostico', 'reparacion', 'cambio', 'cita', 'servicio'];
const palabrasRepuesto = ['filtro', 'pastilla', 'bujia', 'cable', 'repuesto', 'pieza', 'kit'];

function detectarRuta(q) {
  const texto = q.toLowerCase();
  if (palabrasServicio.some(p => texto.includes(p))) return '/servicios';
  if (palabrasRepuesto.some(p => texto.includes(p))) return '/repuestos';
  return '/motocicletas';
}

function Inicio() {
  const [motos, setMotos] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/motocicletas/').then(res => setMotos(res.data.slice(0, 3)));
    api.get('/servicios/').then(res => setServicios(res.data.slice(0, 3)));
  }, []);

  const handleBuscar = (e) => {
    e.preventDefault();
    if (!busqueda.trim()) return;
    const ruta = detectarRuta(busqueda.trim());
    navigate(`${ruta}?q=${encodeURIComponent(busqueda.trim())}`);
  };

  return (
    <>
      <section className="hero">
        <h1>Bienvenido a <span style={{ color: '#7ec8f7' }}>Motofer</span></h1>
        <p>Tu tienda de motocicletas, repuestos y servicios en un solo lugar.</p>
        <form onSubmit={handleBuscar} style={{ display: 'flex', gap: '8px', marginTop: '1.5rem', maxWidth: '480px', margin: '1.5rem auto 0' }}>
          <input
            type="text"
            placeholder="Buscar motos, repuestos, servicios..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            style={{ flex: 1, padding: '0.65rem 1rem', borderRadius: '8px', border: 'none', fontSize: '15px' }}
          />
          <button type="submit" className="hero-btn" style={{ margin: 0 }}>Buscar</button>
        </form>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
          <Link to="/motocicletas" style={{ color: '#7ec8f7', fontSize: '13px' }}>Motocicletas →</Link>
          <Link to="/repuestos" style={{ color: '#7ec8f7', fontSize: '13px' }}>Repuestos →</Link>
          <Link to="/servicios" style={{ color: '#7ec8f7', fontSize: '13px' }}>Servicios →</Link>
        </div>
      </section>

      <div className="section">
        <h2>Motocicletas destacadas</h2>
        <div className="grid">
          {motos.length === 0 ? (
            <p className="empty">Cargando...</p>
          ) : motos.map(m => (
            <div key={m.id} className="card">
              <img src={m.imagen_url} alt={m.nombre} />
              <div className="card-body">
                <h3>{m.nombre}</h3>
                <p className="subtitle">{m.marca_nombre}</p>
                <p className="price">${Number(m.precio).toLocaleString('es-CO')}</p>
              </div>
            </div>
          ))}
        </div>
        <Link to="/motocicletas" className="btn btn-primary" style={{ display: 'block', marginTop: '2rem', textAlign: 'center' }}>Ver todas las motos</Link>
      </div>

      <div className="section-alt">
        <div className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2>Servicios destacados</h2>
          <div className="grid">
            {servicios.length === 0 ? (
              <p className="empty">Cargando...</p>
            ) : servicios.map(s => (
              <div key={s.id} className="service-card">
                <h3>{s.nombre}</h3>
                <p>{s.descripcion}</p>
                <div className="meta">
                  <span className="price">${Number(s.precio_referencial).toLocaleString('es-CO')}</span>
                  <span className="duration">{s.duracion_estimada} min</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/servicios" className="btn btn-primary" style={{ display: 'block', marginTop: '2rem', textAlign: 'center' }}>Ver todos los servicios</Link>
        </div>
      </div>
    </>
  );
}

export default Inicio;
