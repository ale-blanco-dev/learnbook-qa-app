import { test, expect } from '@playwright/test';

test('ordena por valor en todas las páginas', async ({ page }) => {
  await page.goto('/labs/tabla-ordenable?version=corregida');
  await page.getByRole('button', { name: 'Valor' }).click();
  await expect(page.getByRole('columnheader', { name: 'Valor' })).toHaveAttribute('aria-sort', 'ascending');

  const siguiente = page.getByRole('button', { name: 'Siguiente' });
  const codigos: string[] = [];
  const valores: number[] = [];

  for (let n = 1; ; n++) {
    await expect(page.getByRole('status')).toHaveText(new RegExp(`^Página ${n} de`));
    for (const fila of await page.getByTestId('fila-pago').all()) {
      const [codigo, , valor] = await fila.getByRole('cell').allTextContents();
      codigos.push(codigo);
      valores.push(Number(valor.replace(/\D/g, '')));
    }
    if (await siguiente.isDisabled()) break;
    await siguiente.click();
  }

  expect(valores).toEqual([...valores].sort((a, b) => a - b));
  expect(new Set(codigos).size).toBe(23);
  expect(codigos).toHaveLength(23);
});
