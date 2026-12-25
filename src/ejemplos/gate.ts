export type Criterio = { id: string; texto: string };
export type Caso = { criterio: string; cita: string; pasos: string[]; esperado: string };

const VAGO = /\b(correctamente|adecuadamente|como se espera|sin problemas)\b/i;

// El agente propone casos. Esta función decide si entran, sin volver a preguntarle a un modelo.
export function revisar(criterios: Criterio[], casos: Caso[]): string[] {
  const errores: string[] = [];
  const porId = new Map(criterios.map((c) => [c.id, c.texto]));

  casos.forEach((caso, i) => {
    const n = `Caso ${i + 1}`;
    const texto = porId.get(caso.criterio);
    if (!texto) errores.push(`${n}: el criterio ${caso.criterio} no existe`);
    else if (!caso.cita.trim() || !texto.includes(caso.cita)) errores.push(`${n}: la cita no está en ${caso.criterio}`);
    if (caso.pasos.length === 0) errores.push(`${n}: no tiene pasos`);
    if (!caso.esperado.trim() || VAGO.test(caso.esperado)) errores.push(`${n}: el resultado esperado no se puede comprobar`);
  });

  for (const { id } of criterios) {
    if (!casos.some((c) => c.criterio === id)) errores.push(`${id} quedó sin casos`);
  }
  return errores;
}
