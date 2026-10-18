import { useState, useEffect, useRef } from 'react'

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
  'WhatsApp Image 2026-07-26 at 15.47.53.jpeg',
  'WhatsApp Image 2026-07-26 at 15.47.54.jpeg',
  'WhatsApp Image 2026-07-26 at 15.47.54 (1).jpeg',
  'WhatsApp Image 2026-07-26 at 15.47.54 (2).jpeg',
  'WhatsApp Image 2026-09-27 at 16.54.36.jpeg',
  'WhatsApp Image 2026-09-27 at 19.00.50.jpeg',
  'WhatsApp Image 2026-10-17 at 15.33.14.jpeg',
]

function imgUrl(foto) {
  return `${import.meta.env.BASE_URL}fotos/${encodeURIComponent(foto)}`
}

function Galeria() {
  // índice de la foto abierta en el visor, o null si está cerrado
  const [abierta, setAbierta] = useState(null)
  const touchX = useRef(null)

  function anterior() {
    setAbierta(i => (i - 1 + fotos.length) % fotos.length)
  }

  function siguiente() {
    setAbierta(i => (i + 1) % fotos.length)
  }

  useEffect(() => {
    if (abierta === null) return
    function onKey(e) {
      if (e.key === 'Escape') setAbierta(null)
      if (e.key === 'ArrowLeft') anterior()
      if (e.key === 'ArrowRight') siguiente()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [abierta])

  function onTouchStart(e) {
    touchX.current = e.touches[0].clientX
  }

  function onTouchEnd(e) {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) < 50) return
    if (dx > 0) anterior()
    else siguiente()
  }

  return (
    <section className="section" style={{ minHeight: '100vh' }}>
      <div className="sec-label">Trabajos realizados</div>
      <h2 className="sec-title">Nuestra Galería</h2>
      <p className="sec-sub">Mira algunas de las máquinas que hemos fabricado para nuestros clientes.</p>

      <div className="galeria-grid">
        {fotos.map((foto, i) => (
          <button key={foto} className="galeria-item" onClick={() => setAbierta(i)}
            aria-label={`Ver foto ${i + 1} en grande`}>
            <img src={imgUrl(foto)} loading="lazy" decoding="async"
              alt={`Máquina dispensadora AutoBox — foto ${i + 1}`} />
          </button>
        ))}
      </div>

      {abierta !== null && (
        <div className="visor" onClick={() => setAbierta(null)}
          onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <img src={imgUrl(fotos[abierta])} onClick={e => e.stopPropagation()}
            alt={`Máquina dispensadora AutoBox — foto ${abierta + 1} ampliada`} />

          <button className="visor-btn visor-cerrar" aria-label="Cerrar"
            onClick={() => setAbierta(null)}>✕</button>
          <button className="visor-btn visor-prev" aria-label="Foto anterior"
            onClick={e => { e.stopPropagation(); anterior() }}>‹</button>
          <button className="visor-btn visor-next" aria-label="Foto siguiente"
            onClick={e => { e.stopPropagation(); siguiente() }}>›</button>

          <div className="visor-contador">{abierta + 1} / {fotos.length}</div>
        </div>
      )}
    </section>
  )
}

export default Galeria
