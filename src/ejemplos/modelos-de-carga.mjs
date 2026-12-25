// Un servicio que responde en 50 ms y se congela 5 s a mitad de la prueba.
// El reloj es simulado: el resultado es siempre el mismo.
const CONGELA = 30_000, DESPIERTA = 35_000, FIN = 60_000;
const responde = (t) => (t >= CONGELA && t < DESPIERTA ? DESPIERTA - t : 0) + 50;

// Cerrado: 10 usuarios. Cada uno espera su respuesta y luego pide otra vez.
const cerrado = [];
for (let usuario = 0; usuario < 10; usuario++) {
  for (let t = usuario * 10; t < FIN; ) {
    const latencia = responde(t);
    cerrado.push(latencia);
    t += Math.max(latencia, 100);
  }
}

// Abierto: una petición cada 10 ms, haya respondido o no la anterior.
const abierto = [];
for (let t = 0; t < FIN; t += 10) abierto.push(responde(t));

const p = (xs, q) => [...xs].sort((a, b) => a - b)[Math.ceil(xs.length * q) - 1];
const fila = (xs) => ({ peticiones: xs.length, p95: p(xs, 0.95), p99: p(xs, 0.99), 'más de 1 s': xs.filter((x) => x > 1000).length });

console.table({ cerrado: fila(cerrado), abierto: fila(abierto) });
