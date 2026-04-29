import { useState } from 'react'

const fotos = [
  'WhatsApp Image 2026-04-02 at 13.42.45.jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.45 (1).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.45 (2).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.46.jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.47.jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.47 (1).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.47 (2).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.47 (3).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.48.jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.49.jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.49 (1).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.49 (2).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.49 (3).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.49 (4).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.50.jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.50 (1).jpeg',
  'WhatsApp Image 2026-04-02 at 13.42.50 (2).jpeg',
]

function Galeria() {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <div style={{ height: '1px', background: 'var(--borde)', position: 'relative', zIndex: 1 }} />
      <section className="section" id="galeria">
        <div className="sec-label">Trabajos realizados</div>
        <h2 className="sec-title">Nuestra Galería</h2>
        <p className="sec-sub">Mira algunas de las máquinas que hemos fabricado para nuestros clientes.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '12px'
        }}>
          {fotos.map((foto, i) => (
            <div key={i} onClick={() => setSelected(foto)} style={{
              cursor: 'pointer', borderRadius: '10px', overflow: 'hidden',
              border: '1px solid var(--borde)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'all 0.3s',
              aspectRatio: '1'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.03)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <img
                src={`/AutoBox/fotos/${encodeURIComponent(foto)}`}
                alt={`Máquina AUTOBOX ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', cursor: 'zoom-out'
        }}>
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img
              src={`/AutoBox/fotos/${encodeURIComponent(selected)}`}
              alt="Foto ampliada"
              style={{
                maxWidth: '90vw', maxHeight: '90vh',
                borderRadius: '12px', objectFit: 'contain'
              }}
            />
            <button onClick={() => setSelected(null)} style={{
              position: 'absolute', top: -16, right: -16,
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--azul)', color: 'white',
              border: 'none', cursor: 'pointer',
              fontSize: '1rem', fontWeight: 900,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>✕</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Galeria
