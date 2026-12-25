export const TEMAS = {
  estrategia: {
    nombre: 'Estrategia',
    resumen: 'Qué probar primero, qué dejar por fuera y cómo saber si está funcionando.',
  },
  web: {
    nombre: 'Web',
    resumen: 'Suites de interfaz que otras personas pueden leer, mantener y creer.',
  },
  api: {
    nombre: 'API',
    resumen: 'Contratos, casos negativos y reglas que la interfaz no deja ver.',
  },
  mobile: {
    nombre: 'Mobile',
    resumen: 'Dispositivos, permisos y esperas en Android e iOS.',
  },
  rendimiento: {
    nombre: 'Rendimiento',
    resumen: 'De un requisito vago a un umbral que hace fallar el pipeline.',
  },
  datos: {
    nombre: 'Datos y CI/CD',
    resumen: 'Datos confiables y pipelines que detienen lo que deben detener.',
  },
  ia: {
    nombre: 'IA en QA',
    resumen: 'Probar sistemas que no responden dos veces igual.',
  },
} as const;

export type Tema = keyof typeof TEMAS;
export const CLAVES = Object.keys(TEMAS) as [Tema, ...Tema[]];
