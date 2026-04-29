import { HashRouter, Routes, Route, NavLink } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Modelos from './pages/Modelos'
import Cotizar from './pages/Cotizar'
import Galeria from './pages/Galeria'
import './styles/global.css'

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? 'var(--azul)' : '#1a202c',
    textDecoration: 'none',
    fontSize: '0.78rem',
    fontWeight: 700,
    letterSpacing: '2px',
    textTransform: 'uppercase',
    borderBottom: isActive ? '2px solid var(--azul)' : '2px solid transparent',
    paddingBottom: '2px',
    transition: 'all 0.3s'
  })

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
      <NavLink to="/" style={{ textDecoration: 'none' }}>
        <div style={{
          fontFamily: "'Black Ops One', cursive",
          fontSize: '1.7rem', letterSpacing: '5px',
          background: 'linear-gradient(120deg, var(--azul), var(--verde))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>
          AUTOBOX
        </div>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" style={linkStyle}>Inicio</NavLink>
        <NavLink to="/modelos" style={linkStyle}>Modelos</NavLink>
        <NavLink to="/cotizar" style={linkStyle}>Cotizar</NavLink>
        <NavLink to="/galeria" style={linkStyle}>Galería</NavLink>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      borderTop: '1px solid var(--borde)', padding: '40px 48px', textAlign: 'center'
    }}>
      <div style={{
        fontFamily: "'Black Ops One', cursive", fontSize: '1.4rem', letterSpacing: '4px',
        background: 'linear-gradient(120deg, var(--azul), var(--verde))',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        marginBottom: '8px'
      }}>AUTOBOX</div>
      <div style={{ color: 'var(--gris)', fontSize: '0.75rem', letterSpacing: '1px' }}>
        AutoBox · Máquinas dispensadoras automatizadas · Ecuador
      </div>
    </footer>
  )
}

function App() {
  return (
    <HashRouter>
      <div className="bg-layer" />
      <div className="grid-layer" />
      <Navbar />
      <div style={{ paddingTop: '70px' }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/modelos" element={<Modelos />} />
          <Route path="/cotizar" element={<Cotizar />} />
          <Route path="/galeria" element={<Galeria />} />
        </Routes>
      </div>
      <Footer />
    </HashRouter>
  )
}

export default App