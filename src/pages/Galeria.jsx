import { useState, useEffect } from 'react'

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
  'WhatsApp Image 2026-06-14 at 16.43.17 (1).jpeg',
  'WhatsApp Image 2026-06-14 at 16.43.17 (2).jpeg',
  'WhatsApp Image 2026-06-14 at 16.43.18.jpeg',
  'WhatsApp Image 2026-06-15 at 19.40.48.jpeg',
  'WhatsApp Image 2026-06-15 at 19.40.49.jpeg',
  'WhatsApp Image 2026-06-15 at 19.42.17.jpeg',
  'WhatsApp Image 2026-06-15 at 19.42.17 (1).jpeg',
  'WhatsApp Image 2026-06-15 at 19.43.00.jpeg',
]

function Galeria() {
  const [current, setCurrent] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % fotos.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [current])

  function prev() {
    setCurrent(prev => (prev - 1 + fotos.length) % fotos.length)
  }

  function next() {
    setCurrent(prev => (prev + 1) % fotos.length)
  }

  function getIndex(offset) {
    return (current + offset + fotos.length) % fotos.length
  }

  function imgUrl(foto) {
    return `/AutoBox/fotos/${encodeURIComponent(foto)}`
  }

  return (
    <section className="section" style={{ minHeight: '100vh' }}>
      <div className="sec-label">Trabajos realizados</div>
      <h2 className="sec-title">Nuestra Galería</h2>
      <p className="sec-sub">Mira algunas de las máquinas que hemos fabricado para nuestros clientes.</p>

      {/* CARRUSEL */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', padding: '20px 0' }}>

        {/* FLECHA IZQUIERDA */}
        <button onClick={prev} style={{
          position: 'absolute', left: 0, zIndex: 10,
          width: 48, height: 48, borderRadius: '50%',
          background: 'var(--azul)', color: 'white',
          border: 'none', cursor: 'pointer', fontSize: '1.2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          transition: 'all 0.3s'
        }}>‹</button>

        {/* FOTO IZQUIERDA */}
        <div onClick={() => setLightbox(fotos[getIndex(-1)])} style={{
          width: '22%', aspectRatio: '3/4',
          borderRadius: '12px', overflow: 'hidden',
          opacity: 0.4, filter: 'blur(2px)',
          cursor: 'pointer', flexShrink: 0,
          transition: 'all 0.5s',
          transform: 'scale(0.85)'
        }}>
          <img src={imgUrl(fotos[getIndex(-1)])} alt="prev"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* FOTO PRINCIPAL */}
        <div onClick={() => setLightbox(fotos[current])} style={{
          width: '40%', aspectRatio: '3/4',
          borderRadius: '16px', overflow: 'hidden',
          cursor: 'pointer', flexShrink: 0,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          transition: 'all 0.5s',
          transform: 'scale(1)',
          border: '3px solid var(--azul)'
        }}>
          <img src={imgUrl(fotos[current])} alt="main"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* FOTO DERECHA */}
        <div onClick={() => setLightbox(fotos[getIndex(1)])} style={{
          width: '22%', aspectRatio: '3/4',
          borderRadius: '12px', overflow: 'hidden',
          opacity: 0.4, filter: 'blur(2px)',
          cursor: 'pointer', flexShrink: 0,
          transition: 'all 0.5s',
          transform: 'scale(0.85)'
        }}>
          <img src={imgUrl(fotos[getIndex(1)])} alt="next"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* FLECHA DERECHA */}
        <button onClick={next} style={{
          position: 'absolute', right: 0, zIndex: 10,
          width: 48, height: 48, borderRadius: '50%',
          background: 'var(--azul)', color: 'white',
          border: 'none', cursor: 'pointer', fontSize: '1.2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          transition: 'all 0.3s'
        }}>›</button>
      </div>

      {/* DOTS */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
        {fotos.map((_, i) => (
          <div key={i} onClick={() => setCurrent(i)} style={{
            width: i === current ? 24 : 8,
            height: 8, borderRadius: '4px',
            background: i === current ? 'var(--azul)' : 'var(--borde)',
            cursor: 'pointer', transition: 'all 0.3s'
          }} />
        ))}
      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', cursor: 'zoom-out'
        }}>
          <div style={{ position: 'relative' }}>
            <img src={imgUrl(lightbox)} alt="ampliada"
              style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: '12px', objectFit: 'contain' }} />
            <button onClick={() => setLightbox(null)} style={{
              position: 'absolute', top: -16, right: -16,
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--azul)', color: 'white',
              border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: 900,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>✕</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Galeria
