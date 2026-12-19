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
    description: '3 salidas para líquidos y bebidas.',
    icon: '🗄️',
    outlets: [3],
    systems: ['arduino', 'plc'],
    prices: {
      3: { arduino: 600, plc: 670 }
    }
  },
  
  tabaco: {
    name: 'DISPENSADOR DE TABACOS',
    medidas: '40 frontal × 35 prof × 50 alto cm',
    description: 'Dispensador automático de cigarrillos de 3 y 4 salidas.',
    icon: '🚬',
    outlets: [3, 4],
    systems: ['estandar', 'pro'],
    prices: {
      3: { estandar: 600, pro: 670 },
      4: { estandar: 675, pro: 745 }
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
      1: { plc: 1300 }
    }
  },

  automotriz: {
    name: 'AUTOMOTRIZ COMPLETA',
    medidas: 'Incluye compresor de 2 HP, mangueras y pistolas',
    description: '3 productos para autolavados: abrillantador de tablero, grafito y brillo de llantas. Lista para trabajar.',
    icon: '🚗',
    outlets: [3],
    systems: ['moneda', 'acumulador'],
    prices: {
      3: { moneda: 950, acumulador: 1100 }
    }
  },

  automotrizSinCompresor: {
    name: 'AUTOMOTRIZ SIN COMPRESOR',
    medidas: 'Para autolavados que ya tienen su propio compresor',
    description: '3 productos para autolavados: abrillantador de tablero, grafito y brillo de llantas.',
    icon: '🚙',
    outlets: [3],
    systems: ['moneda', 'acumulador'],
    prices: {
      3: { moneda: 700, acumulador: 850 }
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

// Opción de control remoto por Wi-Fi (interruptor inteligente tipo Sonoff).
// El cliente enciende/apaga la máquina y programa horarios desde el celular.
// PRECIOS PROVISIONALES: confirmar antes de publicar.
export const WIFI_CONTROL = {
  // Máquinas de bajo consumo (controlador, bombas, motores pequeños)
  basico: {
    label: 'Control Wi-Fi',
    detalle: 'Interruptor inteligente 10 A con app y horarios.',
    price: 25
  },
  // Máquinas con compresor: el interruptor Wi-Fi activa un contactor que maneja el motor
  potencia: {
    label: 'Control Wi-Fi (potencia)',
    detalle: 'Interruptor inteligente + contactor para el compresor, con app y horarios.',
    price: 45
  }
}

// Variante de control Wi-Fi que corresponde a cada modelo
export function wifiOptionFor(modelKey) {
  return modelKey === 'automotriz' ? WIFI_CONTROL.potencia : WIFI_CONTROL.basico
}
