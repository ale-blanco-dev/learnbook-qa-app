const p = (xs, q) => [...xs].sort((a, b) => a - b)[Math.ceil(xs.length * q) - 1];
const repetir = (veces, ms) => Array(veces).fill(ms);

// Dos instancias detrás del mismo balanceador. Una recibe casi todo el tráfico.
const instanciaA = [...repetir(8_800, 120), ...repetir(1_000, 900), ...repetir(200, 2_500)];
const instanciaB = repetir(500, 80);
const todas = [...instanciaA, ...instanciaB];

const media = todas.reduce((s, x) => s + x, 0) / todas.length;
console.log('Promedio:              ', Math.round(media), 'ms');
console.log('p95 de A y de B:       ', p(instanciaA, 0.95), 'y', p(instanciaB, 0.95), 'ms');
console.log('Promedio de los dos p95:', (p(instanciaA, 0.95) + p(instanciaB, 0.95)) / 2, 'ms');
console.log('p95 real:              ', p(todas, 0.95), 'ms');
console.log('p99 real:              ', p(todas, 0.99), 'ms');
