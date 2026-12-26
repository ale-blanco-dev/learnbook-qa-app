export const TEMAS = {
  estrategia: {
    nombre: 'Estrategia',
    resumen: 'Qué probar primero, qué automatizar y qué métricas usar.',
  },
  web: {
    nombre: 'Web',
    resumen: 'Automatización de interfaz con Playwright.',
  },
  api: {
    nombre: 'API',
    resumen: 'Contratos, casos negativos y RestAssured.',
  },
  mobile: {
    nombre: 'Mobile',
    resumen: 'Appium, dispositivos y permisos en Android e iOS.',
  },
  rendimiento: {
    nombre: 'Rendimiento',
    resumen: 'Pruebas de carga con k6 y cómo leer los resultados.',
  },
  datos: {
    nombre: 'Datos y CI/CD',
    resumen: 'Validación de ETL, datos de prueba y pipelines.',
  },
  ia: {
    nombre: 'IA en QA',
    resumen: 'Cómo trabajo con agentes, skills y MCP, y cómo probar un sistema con IA.',
  },
} as const;

export type Tema = keyof typeof TEMAS;
export const CLAVES = Object.keys(TEMAS) as [Tema, ...Tema[]];
