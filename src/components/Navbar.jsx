function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 48px',
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(24px)',
      borderBottom: '1px solid var(--borde)',
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
    }}>
      <div style={{
        fontFamily: "'Black Ops One', cursive",
        fontSize: '1.7rem', letterSpacing: '5px',
        background: 'linear-gradient(120deg, var(--azul), var(--verde))',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
      }}>
        AUTOBOX
      </div>
      <div className="nav-links">
        <a href="#modelos" style={{
          color: '#1a202c', textDecoration: 'none',
          fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase'
        }}>Modelos</a>
        <a href="#configurador" style={{
          color: '#1a202c', textDecoration: 'none',
          fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase'
        }}>Cotizar</a>
        <a href="#galeria" style={{
          color: '#1a202c', textDecoration: 'none',
          fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase'
        }}>Galería</a>
      </div>
    </nav>
  )
}

export default Navbar
