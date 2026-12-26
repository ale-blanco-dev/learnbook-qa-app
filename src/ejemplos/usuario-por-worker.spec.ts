import { test as base, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';

type Usuario = { nombre: string; headers: Record<string, string> };

const test = base.extend<{ llave: string }, { usuario: Usuario }>({
  // Se crea una vez por worker
  usuario: [
    async ({}, use) => {
      const nombre = `qa-${randomUUID()}`;
      await use({ nombre, headers: { Authorization: `Bearer ${nombre}` } });
      // Aquí se borraría el usuario, si la API lo permite.
    },
    { scope: 'worker' },
  ],
  // Se crea una vez por test
  llave: async ({}, use) => use(randomUUID()),
});

for (const valor of [10_000, 20_000, 30_000]) {
  test(`registra un pago de ${valor}`, async ({ request, usuario, llave }) => {
    const creado = await request.post('/pagos', {
      headers: { ...usuario.headers, 'Idempotency-Key': llave },
      data: { cuenta: 'A-1', valor },
    });
    const { id } = await creado.json();

    // Busca su propio pago, porque otros tests del worker usan el mismo usuario
    const lista = await (await request.get('/pagos', { headers: usuario.headers })).json();
    expect(lista).toContainEqual({ id, usuario: usuario.nombre, cuenta: 'A-1', valor });
  });
}
