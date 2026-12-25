// node tasa-flaky.mjs reporte.json
import { readFileSync } from 'node:fs';

const { stats } = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const total = stats.expected + stats.unexpected + stats.flaky;
const tasa = total === 0 ? 0 : (stats.flaky / total) * 100;

console.log(`${stats.flaky} de ${total} tests pasaron solo al reintentar (${tasa.toFixed(1)} %)`);
