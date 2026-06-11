import { useState } from 'react';
import { useCarrito } from '../context/CarritoContext';
import api from '../services/api';

function Carrito() {
  const { items, quitar, vaciar, total, abierto, setAbierto } = useCarrito();
  const [paso, setPaso] = useState('carrito');
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '' });
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);
  const [error, setError] = useState('');

  const enviar = async () => {
    if (!form.nombre || !form.email) { setError('Nombre y email son obligatorios.'); return; }
    setEnviando(true); setError('');
    try {
      let clienteId;
      try {
        const rc = await api.post('/clientes/', form);
        clienteId = rc.data.id;
      } catch {
        const rb = await api.get('/clientes/?email=' + form.email);
        if (rb.data.length > 0) clienteId = rb.data[0].id;
        else throw new Error('No se pudo crear el cliente.');
      }
      const cot = await api.post('/cotizaciones/', { cliente: clienteId, estado: 'borrador', notas: '' });
      const cotId = cot.data.id;
      for (const item of items) {
        await api.post('/detalles-cotizacion/', {
          cotizacion: cotId,
          repuesto: item.tipo === 'repuesto' ? item.id : null,
          servicio: item.tipo === 'servicio' ? item.id : null,
          cantidad: item.cantidad,
          precio_unitario: item.precio
        });
      }
      vaciar(); setExito(true); setPaso('carrito');
    } catch (e) { setError('Error al enviar. Intenta de nuevo.'); }
    setEnviando(false);
  };

  if (!abierto) return (
    <button onClick={() => setAbierto(true)} style={{
      position: 'fixed', bottom: '2rem', right: '2rem', background: '#2d6bc4',
      color: '#fff', border: 'none', borderRadius: '50px', padding: '0.85rem 1.5rem',
      fontSize: '1rem', fontWeight: '700', cursor: 'pointer',
      boxShadow: '0 4px 20px rgba(45,107,196,0.35)',
      zIndex: 999, display: 'flex', alignItems: 'center', gap: '0.5rem'
    }}>
      Carrito {items.length > 0 && <span style={{ background: '#e63946', borderRadius: '50%', padding: '0.1rem 0.45rem', fontSize: '0.8rem' }}>{items.reduce((a,i) => a + i.cantidad, 0)}</span>}
    </button>
  );

  return (
    <div style={{ position: 'fixed', top: 0, right: 0, width: '380px', height: '100vh', background: '#fff', boxShadow: '-4px 0 24px rgba(0,0,0,0.12)', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid #d4e3f5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a2b4a' }}>Carrito</h2>
        <button onClick={() => { setAbierto(false); setPaso('carrito'); setExito(false); }} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', color: '#6b8099' }}>X</button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        {exito ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h3 style={{ color: '#1a2b4a', marginTop: '1rem' }}>Cotizacion enviada!</h3>
            <p style={{ color: '#6b8099', marginTop: '0.5rem' }}>Nos pondremos en contacto contigo pronto.</p>
            <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => { setExito(false); setAbierto(false); }}>Cerrar</button>
          </div>
        ) : paso === 'carrito' ? (
          items.length === 0
            ? <p style={{ color: '#6b8099', textAlign: 'center', marginTop: '2rem' }}>Tu carrito esta vacio.</p>
            : items.map(item => (
              <div key={item.id + item.tipo} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 0', borderBottom: '1px solid #ebf2fb' }}>
                <div>
                  <p style={{ fontWeight: '600', color: '#1a2b4a', fontSize: '0.95rem' }}>{item.nombre}</p>
                  <p style={{ color: '#6b8099', fontSize: '0.82rem' }}>{item.tipo} x{item.cantidad}</p>
                  <p style={{ color: '#2d6bc4', fontWeight: '700', fontSize: '0.9rem' }}>${Number(item.precio * item.cantidad).toLocaleString('es-CO')}</p>
                </div>
                <button onClick={() => quitar(item.id, item.tipo)} style={{ background: 'none', border: 'none', color: '#e63946', fontSize: '1.1rem', cursor: 'pointer' }}>X</button>
              </div>
            ))
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
            <h3 style={{ color: '#1a2b4a', fontWeight: '700' }}>Tus datos</h3>
            {error && <p style={{ color: '#e63946', fontSize: '0.9rem' }}>{error}</p>}
            <input placeholder="Nombre completo" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #d4e3f5', fontSize: '0.92rem' }} />
            <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #d4e3f5', fontSize: '0.92rem' }} />
            <input placeholder="Telefono" value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #d4e3f5', fontSize: '0.92rem' }} />
          </div>
        )}
      </div>
      {!exito && items.length > 0 && (
        <div style={{ padding: '1.25rem', borderTop: '1px solid #d4e3f5' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontWeight: '600', color: '#1a2b4a' }}>Total estimado:</span>
            <span style={{ fontWeight: '700', color: '#2d6bc4' }}>${Number(total).toLocaleString('es-CO')}</span>
          </div>
          {paso === 'carrito' ? (
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setPaso('datos')}>Continuar</button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn" style={{ flex: 1, background: '#ebf2fb', color: '#1a2b4a' }} onClick={() => setPaso('carrito')}>Volver</button>
              <button className="btn btn-primary" style={{ flex: 2 }} onClick={enviar} disabled={enviando}>{enviando ? 'Enviando...' : 'Enviar cotizacion'}</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Carrito;
