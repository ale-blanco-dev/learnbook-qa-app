import { test as base, expect, type APIRequestContext, type Locator, type Page } from '@playwright/test';

class CarritoPage {
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.total = page.getByTestId('total-carrito');
  }

  abrir() {
    return this.page.goto('/carrito');
  }

  async quitar(producto: string) {
    await this.page
      .getByRole('listitem')
      .filter({ hasText: producto })
      .getByRole('button', { name: 'Quitar' })
      .click();
  }
}

async function crearCarrito(request: APIRequestContext, productos: string[]) {
  const respuesta = await request.post('/api/carritos', { data: { productos } });
  expect(respuesta.status()).toBe(201);
  return (await respuesta.json()) as { id: string };
}

export const test = base.extend<{ carrito: CarritoPage }>({
  carrito: async ({ page, request }, use) => {
    const { id } = await crearCarrito(request, ['Teclado', 'Mouse']);
    await page.addInitScript((c) => localStorage.setItem('carrito', c), id);

    await use(new CarritoPage(page));

    await request.delete(`/api/carritos/${id}`);
  },
});

test('quitar un producto actualiza el total', async ({ carrito }) => {
  await carrito.abrir();
  await carrito.quitar('Mouse');
  await expect(carrito.total).toHaveText('$ 180.000');
});
