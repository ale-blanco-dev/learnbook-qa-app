// Sesiones del último mes por dispositivo. Salen de la analítica de tu app.
const dispositivos = [
  { nombre: 'Samsung A15',    so: 'Android 14', gama: 'media', pantalla: 'grande',  sesiones: 3100 },
  { nombre: 'Xiaomi Redmi 12', so: 'Android 13', gama: 'baja', pantalla: 'grande',  sesiones: 2400 },
  { nombre: 'iPhone 13',      so: 'iOS 18',     gama: 'alta',  pantalla: 'mediana', sesiones: 1500 },
  { nombre: 'Motorola E13',   so: 'Android 13', gama: 'baja',  pantalla: 'grande',  sesiones: 1200 },
  { nombre: 'Samsung S23',    so: 'Android 15', gama: 'alta',  pantalla: 'mediana', sesiones: 900 },
  { nombre: 'iPhone SE 2022', so: 'iOS 17',     gama: 'media', pantalla: 'pequeña', sesiones: 500 },
  { nombre: 'Samsung J7',     so: 'Android 9',  gama: 'baja',  pantalla: 'mediana', sesiones: 400 },
];

// Condiciones que ya causaron defectos, o que el código trata distinto.
const riesgos = {
  'iOS': (d) => d.so.startsWith('iOS'),
  'permisos de Android 13 o más': (d) => /Android 1[3-9]/.test(d.so),
  'poca memoria': (d) => d.gama === 'baja',
  'pantalla pequeña': (d) => d.pantalla === 'pequeña',
  'Android más viejo con soporte': (d) => d.so === 'Android 9',
};

const total = dispositivos.reduce((s, d) => s + d.sesiones, 0);
const pendientes = new Set(Object.keys(riesgos));
const elegidos = [];

while (pendientes.size) {
  const cubre = (d) => [...pendientes].filter((r) => riesgos[r](d));
  const [mejor] = dispositivos
    .filter((d) => cubre(d).length)
    .sort((a, b) => cubre(b).length - cubre(a).length || b.sesiones - a.sesiones);
  if (!mejor) throw new Error(`Ningún dispositivo cubre: ${[...pendientes].join(', ')}`);
  elegidos.push({ dispositivo: mejor.nombre, cubre: cubre(mejor).join(' + ') });
  cubre(mejor).forEach((r) => pendientes.delete(r));
}

console.table(elegidos);
const sesiones = dispositivos
  .filter((d) => elegidos.some((e) => e.dispositivo === d.nombre))
  .reduce((s, d) => s + d.sesiones, 0);
console.log(`Sesiones representadas: ${Math.round((sesiones / total) * 100)} %`);
