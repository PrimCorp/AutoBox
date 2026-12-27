export const MODELS = {
  mini: {
    name: 'MINI',
    medidas: '1 salida: 40×35×70 · 2 salidas: 50×60×70 · 3 salidas: 60×50×70 cm',
    medidasPorSalida: {
      1: '40 frontal × 35 prof × 70 alto cm',
      2: '50 frontal × 60 prof × 70 alto cm',
      3: '60 frontal × 50 prof × 70 alto cm'
    },
    description: 'Compacta, para líquidos y bebidas, de 1 a 3 salidas. La de 3 salidas es solo con sistema industrial.',
    icon: '📦',
    outlets: [1, 2, 3],
    systems: ['arduino', 'plc'],
    prices: {
      1: { arduino: 450, plc: 525 },
      2: { arduino: 500, plc: 575 },
      3: { arduino: null, plc: 625 }
    }
  },
  estandar: {
    name: 'ESTÁNDAR',
    medidas: '60 frontal × 50 prof × 140 alto cm',
    description: '3 y 4 salidas para líquidos y bebidas, con sistema industrial.',
    icon: '🗄️',
    outlets: [3, 4],
    systems: ['plc', 'contador'],
    prices: {
      3: { plc: 750, contador: 885 },
      4: { plc: 800, contador: 935 }
    }
  },

  tabaco: {
    name: 'DISPENSADOR DE TABACOS',
    medidas: 'Medidas según el número de salidas',
    description: 'Dispensador automático de cigarrillos de 1 a 4 salidas.',
    icon: '🚬',
    outlets: [1, 2, 3, 4],
    systems: ['arduino'],
    prices: {
      1: { arduino: 450 },
      2: { arduino: 500 },
      3: { arduino: 550 },
      4: { arduino: 600 }
    }
  },

  limpieza: {
    name: 'PRODUCTOS DE LIMPIEZA',
    medidas: '100 frontal × 50 prof × 160 alto cm',
    description: '6 productos de limpieza al granel en una sola máquina, con pantalla informativa.',
    icon: '🧴',
    outlets: [6],
    systems: ['plc'],
    prices: {
      6: { plc: 1100 }
    }
  },

  agua: {
    name: 'AGUA EN BOTELLONES',
    medidas: '60 frontal × 50 prof × 80 alto cm',
    description: 'Acero inoxidable, para botellón de 20 L: lavado, llenado y stop. No incluye sistema de purificación.',
    icon: '💧',
    outlets: [1],
    systems: ['plc'],
    prices: {
      1: { plc: 1150 }
    }
  },

  automotriz: {
    name: 'DETALLADO COMPLETO',
    medidas: '60 frontal × 50 prof × 140 alto cm',
    description: 'Incluye compresor de 2 HP, mangueras y pistolas. 3 productos para autolavados: abrillantador de tablero, grafito y brillo de llantas. Lista para trabajar.',
    icon: '🚗',
    outlets: [3],
    systems: ['moneda', 'acumulador'],
    prices: {
      3: { moneda: 950, acumulador: 1135 }
    }
  },

  automotrizSinCompresor: {
    name: 'DETALLADO SIN COMPRESOR',
    medidas: 'Para autolavados que ya tienen su propio compresor',
    description: '3 productos para autolavados: abrillantador de tablero, grafito y brillo de llantas.',
    icon: '🚙',
    outlets: [3],
    systems: ['basico', 'medio'],
    prices: {
      3: { basico: 700, medio: 850 }
    }
  },
  
  premium: {
    name: 'PERSONALIZADA',
    medidas: 'Diseño a medida del cliente',
    description: 'Alta capacidad con hasta 12 recipientes. Sistema industrial.',
    icon: '🏭',
    outlets: [6, 7, 8],
    systems: ['plc'],
    prices: {
      6: { plc: 1000 },
      7: { plc: 1100 },
      8: { plc: 1200 }
    }
  }
}

export const PANTALLA = {
  arduino: 20,
  plc: 25
}

export function medidasDe(model, outlets) {
  if (!model) return '—'
  return (outlets && model.medidasPorSalida?.[outlets]) || model.medidas
}
