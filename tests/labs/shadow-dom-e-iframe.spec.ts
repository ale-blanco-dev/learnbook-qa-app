import { test, expect } from '@playwright/test';

test('paga el total con descuento', async ({ page }) => {
  await page.goto('/labs/shadow-dom-e-iframe');

  await page.getByLabel('Código').fill('QA10');
  await page.getByRole('button', { name: 'Aplicar' }).click();
  await expect(page.getByRole('status')).toHaveText('Total: $90.000');

  const pago = page.frameLocator('iframe[title="Formulario de pago"]');
  await pago.getByLabel('Nombre de quien paga').fill('Ana Rojas');
  await pago.getByRole('button', { name: 'Pagar' }).click();

  await expect(page.getByRole('status')).toHaveText('Ana Rojas pagó $90.000');
});
