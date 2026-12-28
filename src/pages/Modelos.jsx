import { useNavigate } from 'react-router-dom'
import { MODELS } from '../data/prices'

function Modelos() {
  const navigate = useNavigate()

  const minPrice = (model) => {
    return Math.min(...Object.values(model.prices).flatMap(p =>
      Object.values(p).filter(v => v !== null)
    ))
  }

  function irACotizar(key) {
    navigate('/cotizar', { state: { modeloInicial: key } })
  }

  return (
    <section className="section" style={{ minHeight: '100vh' }}>
      <div className="sec-label">Catálogo</div>
      <h2 className="sec-title">Nuestros Modelos</h2>
      <p className="sec-sub">Desde compactos dispensadores hasta estaciones multi-producto de alta capacidad. Todos los precios incluyen IVA.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
        {Object.entries(MODELS).map(([key, model]) => (
          <div key={key}
            onClick={() => irACotizar(key)}
            style={{
              background: 'var(--card)', border: '1px solid var(--borde)',
              borderRadius: '14px', padding: '28px 24px',
              transition: 'all 0.35s', cursor: 'pointer',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-7px)'
              e.currentTarget.style.borderColor = 'rgba(0,153,204,0.4)'
              e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.15)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'var(--borde)'
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)'
            }}>
            <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>{model.icon}</div>
            <div style={{ fontFamily: "'Black Ops One', cursive", fontSize: '1.15rem', letterSpacing: '1px', marginBottom: '8px' }}>
              {model.name}
            </div>
            <div style={{ color: 'var(--gris)', fontSize: '0.78rem', lineHeight: 1.6, marginBottom: '16px' }}>
              {model.description}
            </div>
            <div style={{
              background: 'rgba(0,153,204,0.07)', border: '1px solid rgba(0,153,204,0.15)',
              borderRadius: '6px', padding: '8px 12px', fontSize: '0.72rem',
              color: 'var(--azul)', letterSpacing: '1px', marginBottom: '12px'
            }}>
              📐 {model.medidas}
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              background: 'rgba(255,106,0,0.1)', border: '1px solid rgba(255,106,0,0.25)',
              color: 'var(--naranja)', padding: '4px 10px', borderRadius: '50px',
              fontSize: '0.68rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '18px'
            }}>
              {model.outlets.length > 1 ? `${model.outlets[0]}–${model.outlets[model.outlets.length - 1]}` : model.outlets[0]} {model.outlets.length === 1 && model.outlets[0] === 1 ? 'salida' : 'salidas'}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              {key !== 'premium' ? (
                <>
                  <div style={{ fontSize: '0.68rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '1px' }}>Desde</div>
                  <div style={{ fontFamily: "'Black Ops One', cursive", fontSize: '1.7rem', background: 'linear-gradient(120deg, var(--azul), var(--verde))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    ${minPrice(model)}
                  </div>
                </>
              ) : (
                <div style={{ fontSize: '0.85rem', color: 'var(--amarillo)', fontWeight: 700 }}>
                  Cotización a medida
                </div>
              )}
            </div>

            {/* BOTÓN COTIZAR */}
            <div style={{
              marginTop: '16px', padding: '10px',
              background: 'linear-gradient(120deg, var(--azul), var(--verde))',
              borderRadius: '8px', textAlign: 'center',
              color: 'white', fontWeight: 700, fontSize: '0.82rem',
              letterSpacing: '1px'
            }}>
              Cotizar este modelo →
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Modelos
