// Las cifras que citan las guías salen de estos programas. Si cambian, la guía quedó desactualizada.
import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { crearServidor } from '../src/ejemplos/servidor-mcp';
import { revisar } from '../src/ejemplos/gate';

const correr = (archivo: string, ...args: string[]) =>
  execFileSync(process.execPath, [`src/ejemplos/${archivo}`, ...args], { encoding: 'utf8', env: { ...process.env, FORCE_COLOR: '0' } });

test('matriz de dispositivos', () => {
  const s = correr('matriz.mjs');
  for (const x of ['Xiaomi Redmi 12', 'iPhone SE 2022', 'Samsung J7', '33 %']) expect(s).toContain(x);
  expect(s).not.toContain('Samsung A15');
});

test('modelos de carga', () => {
  const s = correr('modelos-de-carga.mjs');
  expect(s).toMatch(/cerrado\s*│ 5510\s*│ 50\s*│ 50\s*│ 10 /);
  expect(s).toMatch(/abierto\s*│ 6000\s*│ 2050\s*│ 4450\s*│ 405 /);
});

test('percentiles', () => {
  const s = correr('percentiles.mjs');
  for (const x of ['238 ms', '900 y 80 ms', '490 ms', '900 ms', '2500 ms']) expect(s).toContain(x);
});

test('intervalos de Wilson', () => {
  expect(correr('evaluar.mjs').trim().split('\n')).toEqual([
    '19/20: entre 76.4 % y 99.1 % -> faltan casos',
    '95/100: entre 88.8 % y 97.8 % -> faltan casos',
    '475/500: entre 92.7 % y 96.6 % -> cumple',
    '400/500: entre 76.3 % y 83.3 % -> no cumple',
  ]);
});

test('tasa de tests flaky', ({}, info) => {
  const reporte = info.outputPath('reporte.json');
  writeFileSync(reporte, JSON.stringify({ stats: { expected: 95, unexpected: 1, flaky: 4, skipped: 7 } }));
  expect(correr('tasa-flaky.mjs', reporte)).toContain('4 de 100 tests pasaron solo al reintentar (4.0 %)');
});

test('reconciliación', () => {
  const [preparar, resto] = readFileSync('src/ejemplos/reconciliacion.sql', 'utf8').split('-- Conteo');
  const [conteo, detalle] = resto.split('-- Reconciliación por llave');
  const db = new DatabaseSync(':memory:');
  db.exec(preparar);
  expect({ ...db.prepare(conteo.slice(conteo.indexOf('SELECT'))).get() }).toEqual({ en_origen: 4, en_destino: 4 });
  expect(db.prepare(detalle).all().map((f) => Object.values(f))).toEqual([
    [2, 'duplicado', null, null],
    [2, 'valor distinto', 80000, 8000],
    [3, 'falta en destino', 20000, null],
    [4, 'valor distinto', null, 0],
  ]);
});

test.describe('gate', () => {
  const criterios = [
    { id: 'CA-1', texto: 'Tras 3 intentos fallidos la cuenta se bloquea 15 minutos' },
    { id: 'CA-2', texto: 'El usuario bloqueado ve cuánto falta' },
  ];
  const bueno = { criterio: 'CA-1', cita: 'la cuenta se bloquea 15 minutos', pasos: ['Fallar 3 veces'], esperado: 'El cuarto intento responde 423' };

  test('acepta lo que se puede comprobar', () => {
    expect(revisar(criterios, [bueno, { criterio: 'CA-2', cita: 've cuánto falta', pasos: ['Entrar'], esperado: 'Muestra los minutos' }])).toEqual([]);
  });
  test('rechaza citas inventadas, resultados vagos y criterios sin casos', () => {
    expect(revisar(criterios, [{ ...bueno, cita: 'se bloquea 30 minutos' }, { ...bueno, esperado: 'Funciona correctamente' }])).toEqual([
      'Caso 1: la cita no está en CA-1',
      'Caso 2: el resultado esperado no se puede comprobar',
      'CA-2 quedó sin casos',
    ]);
  });
});

test.describe('servidor MCP', () => {
  const conectar = async (resultado: { total: number; fallidos: string[] }) => {
    let llamadas = 0;
    const servidor = crearServidor({ suites: ['humo'], ejecutar: async () => (llamadas++, resultado) });
    const cliente = new Client({ name: 'prueba', version: '1.0.0' });
    const [a, b] = InMemoryTransport.createLinkedPair();
    await Promise.all([servidor.connect(a), cliente.connect(b)]);
    return { llamar: (suite: string) => cliente.callTool({ name: 'ejecutar_suite', arguments: { suite } }), llamadas: () => llamadas };
  };

  for (const [total, fallidos, veredicto] of [[5, [], 'verde'], [5, ['pago'], 'rojo'], [0, [], 'sin evidencia']] as const) {
    test(`${total} tests con ${fallidos.length} fallidos: ${veredicto}`, async () => {
      const { llamar } = await conectar({ total, fallidos: [...fallidos] });
      expect((await llamar('humo')).structuredContent).toMatchObject({ veredicto });
    });
  }
  test('una suite desconocida es un error y no ejecuta nada', async () => {
    const { llamar, llamadas } = await conectar({ total: 1, fallidos: [] });
    expect(await llamar('humo; rm -rf /')).toMatchObject({ isError: true });
    expect(llamadas()).toBe(0);
  });
});
