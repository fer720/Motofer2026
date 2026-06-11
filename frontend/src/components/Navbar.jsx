import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/motocicletas', label: 'Motocicletas' },
    { to: '/repuestos', label: 'Repuestos' },
    { to: '/servicios', label: 'Servicios' },
    { to: '/contacto', label: 'Contacto' },
  ];

  return (
    <nav style={{
      background: '#ffffff',
      borderBottom: '1px solid #dce6f0',
      padding: '0 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '64px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to='/' style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.4rem', fontWeight: '700', color: '#1a2b4a' }}>Motofer</span>
      </Link>
      <div style={{ display: 'flex', gap: '0.25rem' }}>
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.95rem',
              fontWeight: pathname === link.to ? '600' : '400',
              color: pathname === link.to ? '#2d6bc4' : '#4a5568',
              background: pathname === link.to ? '#ebf2fb' : 'transparent',
            }}
          >{link.label}</Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar
