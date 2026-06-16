export const MODELS = {
  mini: {
    name: 'MINI',
    medidas: '45 frontal × 50 prof × 70 alto cm',
    description: 'Compacto, ideal para un solo producto con hasta 2 salidas. Perfecto para espacios reducidos.',
    icon: '📦',
    outlets: [1, 2],
    systems: ['arduino', 'plc'],
    prices: {
      1: { arduino: 350, plc: 500 },
      2: { arduino: 450, plc: 600 }
    }
  },
  estandar: {
    name: 'ESTÁNDAR',
    medidas: '60 frontal × 50 prof × 140 alto cm',
    description: '3 a 6 salidas, almacena hasta 6 recipientes.',
    icon: '🗄️',
    outlets: [3, 4, 5, 6],
    systems: ['arduino', 'plc'],
    prices: {
      3: { arduino: 550, plc: 700 },
      4: { arduino: null, plc: 800 },
      5: { arduino: null, plc: 900 },
      6: { arduino: null, plc: 1000 }
    }
  },
  
  tabaco: {
    name: 'DISPENSADOR DE TABACOS',
    medidas: '40 frontal × 35 prof × 50 alto cm',
    description: 'Dispensador automático de cigarrillos. Hasta 3 salidas. Medidas varían según salidas.',
    icon: '🚬',
    outlets: [1, 2, 3],
    systems: ['estandar', 'pro'],
    prices: {
      1: { estandar: 450, pro: 500 },
      2: { estandar: 525, pro: 575 },
      3: { estandar: 600, pro: 650 }
    }
  },
  
  premium: {
    name: 'PERSONALIZADA',
    medidas: 'Diseño a medida del cliente',
    description: 'Alta capacidad con hasta 12 recipientes. Sistema PLC exclusivo.',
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
  arduino: 50,
  plc: 80
}
