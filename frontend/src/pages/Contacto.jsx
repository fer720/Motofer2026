function Contacto() {
  return (
    <main>
      <div className="page-header">
        <h1>Contacto</h1>
      </div>
      <div className="section" style={{paddingTop: 0}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: '860px'}}>
          <div style={{background: '#0a0a0a', borderRadius: '10px', padding: '2rem', border: '1px solid #1a1a2e', boxShadow: '0 4px 20px rgba(0,120,255,0.1)'}}>
            <h3 style={{fontFamily: 'Rajdhani, sans-serif', color: '#0078ff', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.25rem'}}>Ubicacion</h3>
            <p style={{color: '#eee', fontSize: '0.95rem', marginBottom: '0.5rem'}}>Calle Principal #123</p>
            <p style={{color: '#888', fontSize: '0.85rem'}}>Bucaramanga, Colombia</p>
          </div>
          <div style={{background: '#0a0a0a', borderRadius: '10px', padding: '2rem', border: '1px solid #1a1a2e', boxShadow: '0 4px 20px rgba(0,120,255,0.1)'}}>
            <h3 style={{fontFamily: 'Rajdhani, sans-serif', color: '#0078ff', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.25rem'}}>Telefono</h3>
            <p style={{color: '#eee', fontSize: '0.95rem', marginBottom: '0.5rem'}}>+57 300 000 0000</p>
            <p style={{color: '#888', fontSize: '0.85rem'}}>Lunes a Sabado 8am - 6pm</p>
          </div>
          <div style={{background: '#0a0a0a', borderRadius: '10px', padding: '2rem', border: '1px solid #1a1a2e', boxShadow: '0 4px 20px rgba(0,120,255,0.1)'}}>
            <h3 style={{fontFamily: 'Rajdhani, sans-serif', color: '#0078ff', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.25rem'}}>Email</h3>
            <p style={{color: '#eee', fontSize: '0.95rem', marginBottom: '0.5rem'}}>info@motofer.com</p>
            <p style={{color: '#888', fontSize: '0.85rem'}}>Respuesta en 24 horas</p>
          </div>
        </div>
      </div>
    </main>
  );
}
export default Contacto
