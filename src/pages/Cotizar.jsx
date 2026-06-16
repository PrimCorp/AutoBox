import { useLocation } from 'react-router-dom'
import Configurator from '../components/Configurator'

function Cotizar() {
  const location = useLocation()
  const modeloInicial = location.state?.modeloInicial || null

  return (
    <div style={{ minHeight: '100vh' }}>
      <Configurator modeloInicial={modeloInicial} />
    </div>
  )
}

export default Cotizar
