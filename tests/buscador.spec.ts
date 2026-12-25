import { test, expect } from '@playwright/test';

test('encuentra una guía y la abre', async ({ page }) => {
  await page.goto('/buscar');
  await page.getByRole('searchbox').fill('idempotencia');
  await page.getByRole('list').getByRole('link', { name: /casos negativos/i }).first().click();
  await expect(page).toHaveURL(/\/guias\/api\/casos-negativos$/);
});

test('la búsqueda se puede compartir por la URL', async ({ page }) => {
  await page.goto('/buscar?q=cuarentena');
  await expect(page.getByRole('searchbox')).toHaveValue('cuarentena');
  await expect(page.locator('#resultados li').first()).toBeVisible();
  await expect(page.getByRole('status')).toHaveText(/resultado/);
});

test('sin coincidencias lo dice', async ({ page }) => {
  await page.goto('/buscar?q=zzxxqqww');
  await expect(page.getByRole('status')).toContainText('Nada coincide con "zzxxqqww"');
});
