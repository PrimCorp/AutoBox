import { HashRouter, Routes, Route, NavLink } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Modelos from './pages/Modelos'
import Cotizar from './pages/Cotizar'
import Galeria from './pages/Galeria'
import './styles/global.css'

function Navbar() {
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

  return (
    <nav className="navbar">
      <NavLink to="/" style={{ textDecoration: 'none' }}>
        <div className="navbar-logo">AUTOBOX</div>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" className={linkClass}>Inicio</NavLink>
        <NavLink to="/modelos" className={linkClass}>Modelos</NavLink>
        <NavLink to="/galeria" className={linkClass}>Galería</NavLink>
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
