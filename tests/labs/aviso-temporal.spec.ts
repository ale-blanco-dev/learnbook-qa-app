import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await page.goto('/labs/aviso-temporal');
  await page.clock.pauseAt(Date.now() + 60_000); // desde aquí el tiempo solo avanza con runFor
});

test('el aviso dura cuatro segundos', async ({ page }) => {
  await page.getByRole('button', { name: 'Copiar enlace' }).click();
  await expect(page.getByTestId('aviso')).toHaveText('Enlace copiado (1)');

  await page.clock.runFor(3_900);
  await expect(page.getByTestId('aviso')).toHaveText('Enlace copiado (1)');
  await page.clock.runFor(200);
  await expect(page.getByTestId('aviso')).toBeEmpty();
});

test('el segundo aviso no hereda el tiempo del primero', async ({ page }) => {
  const copiar = page.getByRole('button', { name: 'Copiar enlace' });
  await copiar.click();
  await page.clock.runFor(3_000);
  await copiar.click();
  await page.clock.runFor(3_000);
  await expect(page.getByTestId('aviso')).toHaveText('Enlace copiado (2)');
});
