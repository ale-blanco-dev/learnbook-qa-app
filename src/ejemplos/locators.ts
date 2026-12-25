import { test, expect } from '@playwright/test';

test('anular una factura pide confirmación', async ({ page }) => {
  await page.goto('/facturas');

  // La fila se identifica por un dato del negocio, no por su posición
  const factura = page.getByRole('row').filter({
    has: page.getByRole('cell', { name: 'FV-2041', exact: true }),
  });
  await factura.getByRole('button', { name: 'Anular' }).click();

  const dialogo = page.getByRole('dialog', { name: 'Anular factura FV-2041' });
  await dialogo.getByRole('button', { name: 'Anular' }).click();

  // El estado no tiene un rol propio: aquí sí se justifica un test id
  await expect(factura.getByTestId('estado-factura')).toHaveText('Anulada');
});
