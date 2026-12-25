// Límites de Wilson al 95 %: entre qué valores puede estar la tasa real de aciertos.
export function intervalo(aciertos, total, z = 1.96) {
  const p = aciertos / total;
  const centro = p + z ** 2 / (2 * total);
  const margen = z * Math.sqrt((p * (1 - p)) / total + z ** 2 / (4 * total ** 2));
  const base = 1 + z ** 2 / total;
  return [(centro - margen) / base, (centro + margen) / base];
}

export function decidir(aciertos, total, minimo) {
  const [bajo, alto] = intervalo(aciertos, total);
  if (bajo >= minimo) return 'cumple';
  if (alto < minimo) return 'no cumple';
  return 'faltan casos';
}

const porcentaje = (x) => `${(x * 100).toFixed(1)} %`;
for (const [aciertos, total] of [[19, 20], [95, 100], [475, 500], [400, 500]]) {
  const [bajo, alto] = intervalo(aciertos, total);
  console.log(`${aciertos}/${total}: entre ${porcentaje(bajo)} y ${porcentaje(alto)} -> ${decidir(aciertos, total, 0.9)}`);
}
