// Las cifras que citan las guías salen de estos programas. Si cambian, la guía quedó desactualizada.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { crearServidor } from '../src/ejemplos/servidor-mcp';
import { revisar } from '../src/ejemplos/gate';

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
