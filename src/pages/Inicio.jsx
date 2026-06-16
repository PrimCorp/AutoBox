import Machine3D from '../components/Machine3D'

function Inicio() {
  return (
    <>
      {/* STATS ARRIBA */}
      <div className="stats-grid" style={{ position: 'relative', zIndex: 1, marginTop: '0px' }}>
        {[
          { n: '2', l: 'Modelos' },
          { n: '2', l: 'Sistemas' },
          { n: '$350', l: 'Desde' },
          { n: '24H', l: 'Atención' },
        ].map(s => (
          <div key={s.l} className="stat-item">
            <div className="stat-num">{s.n}</div>
            <div className="stat-label">{s.l}</div>
          </div>
        ))}
      </div>

      {/* HERO */}
      <section style={{
        position: 'relative', zIndex: 1,
        padding: '40px 48px 80px',
        maxWidth: '1300px', margin: '0 auto'
      }}>
        <div className="hero-grid" style={{ width: '100%' }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(0,153,204,0.08)', border: '1px solid rgba(0,153,204,0.25)',
              borderRadius: '50px', padding: '7px 18px',
              fontSize: '0.7rem', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase',
              color: 'var(--azul)', marginBottom: '28px'
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: 'var(--verde)', boxShadow: '0 0 8px var(--verde)',
                display: 'inline-block'
              }} />
              Fabricación propia · Ecuador
            </div>

            <h1 style={{
              fontFamily: "'Black Ops One', cursive",
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 0.95, letterSpacing: '1px', marginBottom: '20px'
            }}>
              DISPENSADORES<br />
              <span style={{
                background: 'linear-gradient(120deg, var(--azul), var(--verde))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
              }}>AUTOBOX</span>
            </h1>

            <p style={{
              color: 'var(--gris)', fontSize: '1rem', fontWeight: 300, lineHeight: 1.8,
              maxWidth: '460px', marginBottom: '40px'
            }}>
              Máquinas dispensadoras profesionales a medida. Configura tu equipo, visualiza el modelo 3D y recibe tu cotización al instante.
            </p>
          </div>

          <div className="hero-3d">
            <Machine3D outlets={1} modelType="mini" height={480} />
          </div>
        </div>
      </section>

      {/* MISIÓN Y VISIÓN */}
      <section className="section">
        <div className="mision-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px'
        }}>
          <div style={{
            background: 'var(--card)', border: '1px solid var(--borde)',
            borderRadius: '16px', padding: '36px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '12px',
              background: 'linear-gradient(120deg, var(--azul), var(--verde))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', marginBottom: '20px'
            }}>🎯</div>
            <div className="sec-label">Visión</div>
            <h3 style={{
              fontFamily: "'Black Ops One', cursive", fontSize: '1.4rem',
              marginBottom: '16px', color: 'var(--blanco)'
            }}>Nuestra Visión</h3>
            <p style={{ color: 'var(--gris)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Ser la empresa líder en fabricación de máquinas dispensadoras automatizadas en Ecuador, llevando tecnología de punta a cada negocio que busque innovar y crecer sin límites.
            </p>
          </div>

          <div style={{
            background: 'var(--card)', border: '1px solid var(--borde)',
            borderRadius: '16px', padding: '36px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '12px',
              background: 'linear-gradient(120deg, var(--verde), var(--azul))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', marginBottom: '20px'
            }}>🚀</div>
            <div className="sec-label">Misión</div>
            <h3 style={{
              fontFamily: "'Black Ops One', cursive", fontSize: '1.4rem',
              marginBottom: '16px', color: 'var(--blanco)'
            }}>Nuestra Misión</h3>
            <p style={{ color: 'var(--gris)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Fabricamos máquinas dispensadoras personalizadas con tecnología propia, brindando a nuestros clientes soluciones confiables, duraderas y a precios accesibles, con atención directa y soporte permanente.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Inicio