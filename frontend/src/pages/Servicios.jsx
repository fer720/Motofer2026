import { useEffect, useState } from 'react';
import api from '../services/api';
import { useCarrito } from '../context/CarritoContext';

const SLOTS = [
  '8:00 AM','9:00 AM','10:00 AM','11:00 AM',
  '12:00 PM','1:00 PM','2:00 PM','3:00 PM',
  '4:00 PM','5:00 PM','6:00 PM'
];

function ModalCita({ servicio, onClose, onConfirmar }) {
  const hoy = new Date().toISOString().split('T')[0];
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [error, setError] = useState('');

  const handleConfirmar = () => {
    if (!fecha || !hora) { setError('Selecciona fecha y hora.'); return; }
    onConfirmar(fecha, hora);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>✕</button>
        <h2 style={styles.modalTitle}>Solicitar Cita</h2>
        <p style={styles.modalServicio}>{servicio.nombre}</p>
        <label style={styles.label}>Fecha</label>
        <input type="date" min={hoy} value={fecha} onChange={e => { setFecha(e.target.value); setError(''); }} style={styles.input} />
        <label style={styles.label}>Hora</label>
        <div style={styles.slotsGrid}>
          {SLOTS.map(slot => (
            <button key={slot} style={{ ...styles.slot, ...(hora === slot ? styles.slotActivo : {}) }} onClick={() => { setHora(slot); setError(''); }}>
              {slot}
            </button>
          ))}
        </div>
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.btnConfirmar} onClick={handleConfirmar}>Agregar al carrito</button>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: '#111', border: '1px solid #222', borderRadius: '12px', padding: '2rem', width: '100%', maxWidth: '420px', position: 'relative', fontFamily: 'Poppins, sans-serif' },
  closeBtn: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#888', fontSize: '1.1rem', cursor: 'pointer' },
  modalTitle: { fontFamily: 'Rajdhani, sans-serif', fontSize: '1.6rem', fontWeight: 700, color: '#fff', margin: '0 0 0.25rem' },
  modalServicio: { color: '#0078ff', fontSize: '0.95rem', marginBottom: '1.5rem' },
  label: { display: 'block', color: '#aaa', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' },
  input: { width: '100%', padding: '0.6rem 0.8rem', background: '#1a1a1a', border: '1px solid #333', borderRadius: '6px', color: '#fff', fontSize: '0.95rem', marginBottom: '1.25rem', boxSizing: 'border-box', colorScheme: 'dark' },
  slotsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.25rem' },
  slot: { padding: '0.45rem 0', background: '#1a1a1a', border: '1px solid #333', borderRadius: '6px', color: '#ccc', fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.15s' },
  slotActivo: { background: '#0078ff', border: '1px solid #0078ff', color: '#fff', fontWeight: 600 },
  error: { color: '#ff4d4d', fontSize: '0.85rem', marginBottom: '0.75rem' },
  btnConfirmar: { width: '100%', padding: '0.75rem', background: '#0078ff', border: 'none', borderRadius: '8px', color: '#fff', fontFamily: 'Rajdhani, sans-serif', fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em', cursor: 'pointer' },
};

function Servicios() {
  const [servicios, setServicios] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [precioMax, setPrecioMax] = useState(100000);
  const [modalServicio, setModalServicio] = useState(null);
  const { agregar, setAbierto } = useCarrito();

  useEffect(() => {
    api.get('/servicios/').then(res => setServicios(res.data));
  }, []);

  const serviciosFiltrados = servicios
    .filter(s => busqueda ? s.nombre.toLowerCase().includes(busqueda.toLowerCase()) : true)
    .filter(s => parseFloat(s.precio_referencial) <= precioMax);

  const handleConfirmar = (fecha, hora) => {
    agregar({ id: modalServicio.id, nombre: modalServicio.nombre, precio: parseFloat(modalServicio.precio_referencial), tipo: 'servicio', fecha, hora });
    setModalServicio(null);
    setAbierto(true);
  };

  return (
    <>
      <div className="page-header">
        <h1>Servicios</h1>
      </div>
      <div className="filters">
        <input
          type="text"
          placeholder="Buscar servicio..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #ccc', fontSize: '14px', minWidth: '220px' }}
        />
      </div>
      <div style={{ padding: '0 1.5rem 1rem' }}>
        <label style={{ fontSize: '13px', color: '#555' }}>
          Precio máximo: <strong style={{ color: '#1C6BF5' }}>${precioMax.toLocaleString('es-CO')}</strong>
        </label>
        <input
          type="range"
          min={0}
          max={100000}
          step={5000}
          value={precioMax}
          onChange={e => setPrecioMax(Number(e.target.value))}
          style={{ width: '100%', marginTop: '6px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#999' }}>
          <span>$0</span><span>$100.000</span>
        </div>
      </div>
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="grid">
          {serviciosFiltrados.length === 0
            ? <p className="empty">No hay servicios con esos filtros.</p>
            : serviciosFiltrados.map(s => (
              <div key={s.id} className="service-card">
                <h3>{s.nombre}</h3>
                <p>{s.descripcion}</p>
                <div className="meta">
                  <span className="price">${Number(s.precio_referencial).toLocaleString('es-CO')}</span>
                  <span className="duration">{s.duracion_estimada} min</span>
                </div>
                <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }} onClick={() => setModalServicio(s)}>
                  Solicitar cita
                </button>
              </div>
            ))
          }
        </div>
      </div>
      {modalServicio && (
        <ModalCita servicio={modalServicio} onClose={() => setModalServicio(null)} onConfirmar={handleConfirmar} />
      )}
    </>
  );
}

export default Servicios;
