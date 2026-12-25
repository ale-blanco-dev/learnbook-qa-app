import { test, expect } from '@playwright/test';

const ANA = { id: 'C-101', nombre: 'Ana Lucía Rojas', ciudad: 'Medellín' };
const LUIS = { id: 'C-103', nombre: 'Luis Mario Peña', ciudad: 'Cartagena' };

test('muestra los resultados de la última búsqueda', async ({ page }) => {
  let responderAna = () => {};
  const permisoAna = new Promise<void>((ok) => (responderAna = ok));

  await page.route('**/lab-data/clientes.json?*', async (route) => {
    const q = new URL(route.request().url()).searchParams.get('q');
    if (q === 'an') await permisoAna;
    await route.fulfill({
      json: { demoraMs: [0, 0], clientes: q === 'an' ? [ANA] : [LUIS] },
    });
  });

  await page.goto('/labs/busqueda?version=corregida');
  const caja = page.getByRole('searchbox', { name: 'Buscar cliente' });
  const resultados = page.getByRole('region', { name: 'Resultados' });
  const filas = page.getByTestId('fila-cliente');

  await caja.fill('an');
  await caja.fill('lu');
  await expect(filas).toContainText(['Luis Mario Peña']);

  responderAna(); // la respuesta vieja llega de última
  await expect(resultados).toHaveAttribute('aria-busy', 'false');
  await expect(filas).toContainText(['Luis Mario Peña']);
});
