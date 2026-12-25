export const TEMAS = {
  estrategia: {
    nombre: 'Estrategia',
    resumen: 'Qué probar primero, qué dejar por fuera y cómo saber si está funcionando.',
    previstas: ['Priorizar por riesgo', 'Qué automatizar y qué no', 'Métricas que sirven y las que engañan'],
  },
  web: {
    nombre: 'Web',
    resumen: 'Suites de interfaz que otras personas pueden leer, mantener y creer.',
    previstas: ['Fixtures, Page Objects y Screenplay', 'Locators y contratos de testabilidad'],
  },
  api: {
    nombre: 'API',
    resumen: 'Contratos, casos negativos y reglas que la interfaz no deja ver.',
    previstas: [
      'Pruebas de contrato o de integración',
      'Casos negativos, idempotencia y autorización',
      'RestAssured con modelos y schema',
    ],
  },
  mobile: {
    nombre: 'Mobile',
    resumen: 'Dispositivos, permisos y esperas en Android e iOS.',
    previstas: ['Matriz de dispositivos por riesgo', 'Appium estable: esperas, contextos y permisos'],
  },
  rendimiento: {
    nombre: 'Rendimiento',
    resumen: 'De un requisito vago a un umbral que hace fallar el pipeline.',
    previstas: [
      'De un requisito a un SLO con thresholds',
      'Modelos de carga abiertos y cerrados',
      'Percentiles y saturación',
    ],
  },
  datos: {
    nombre: 'Datos y CI/CD',
    resumen: 'Datos confiables y pipelines que detienen lo que deben detener.',
    previstas: ['Reconciliar un ETL más allá del COUNT', 'Gates, sharding y cuarentena', 'Datos de prueba aislados'],
  },
  ia: {
    nombre: 'IA en QA',
    resumen: 'Probar sistemas que no responden dos veces igual.',
    previstas: [
      'Evaluar salidas no deterministas',
      'Agentes con gates deterministas',
      'Diseñar un servidor MCP para testing',
    ],
  },
} as const;

export type Tema = keyof typeof TEMAS;
export const CLAVES = Object.keys(TEMAS) as [Tema, ...Tema[]];
