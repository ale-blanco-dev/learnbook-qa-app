import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';

const como = (usuario: string) => ({ Authorization: `Bearer ${usuario}` });
const pago = { cuenta: 'A-1', valor: 50_000 };

test('repetir la misma petición no cobra dos veces', async ({ request }) => {
  const headers = { ...como('ana'), 'Idempotency-Key': randomUUID() };

  const primera = await request.post('/pagos', { headers, data: pago });
  const repetida = await request.post('/pagos', { headers, data: pago });

  expect(primera.status()).toBe(201);
  expect(await repetida.json()).toEqual(await primera.json());

  const { id } = await primera.json();
  const lista = await (await request.get('/pagos', { headers: como('ana') })).json();
  expect(lista.filter((p: { id: string }) => p.id === id)).toHaveLength(1);
});

test('la misma llave con otro contenido se rechaza', async ({ request }) => {
  const headers = { ...como('ana'), 'Idempotency-Key': randomUUID() };
  await request.post('/pagos', { headers, data: pago });

  const alterada = await request.post('/pagos', { headers, data: { ...pago, valor: 90_000 } });
  expect(alterada.status()).toBe(422);
});

test('un usuario no puede leer el pago de otro', async ({ request }) => {
  const creado = await request.post('/pagos', {
    headers: { ...como('ana'), 'Idempotency-Key': randomUUID() },
    data: pago,
  });
  const { id } = await creado.json();

  // Primero, que exista: sin esto, un 404 por id inventado también pasaría
  expect((await request.get(`/pagos/${id}`, { headers: como('ana') })).status()).toBe(200);
  expect((await request.get(`/pagos/${id}`, { headers: como('luis') })).status()).toBe(404);
});

for (const [nombre, data] of Object.entries({
  'valor cero': { ...pago, valor: 0 },
  'valor negativo': { ...pago, valor: -1 },
  'valor como texto': { ...pago, valor: '50000' },
  'sin cuenta': { valor: 50_000 },
})) {
  test(`rechaza ${nombre} sin crear el pago`, async ({ request }) => {
    const usuario = `u-${randomUUID()}`;
    const headers = { ...como(usuario), 'Idempotency-Key': randomUUID() };
    const respuesta = await request.post('/pagos', { headers, data });

    expect(respuesta.status()).toBe(400);
    expect(await (await request.get('/pagos', { headers: como(usuario) })).json()).toEqual([]);
  });
}
