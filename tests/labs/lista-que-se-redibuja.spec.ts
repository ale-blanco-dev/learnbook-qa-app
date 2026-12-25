import { test, expect } from '@playwright/test';

test('marca una tarea mientras la lista cambia', async ({ page }) => {
  await page.goto('/labs/lista-que-se-redibuja');

  const tarea = (nombre: string) =>
    page.getByTestId('tarea').filter({ has: page.getByText(nombre, { exact: true }) }).getByRole('button');

  await tarea('Revisar contrato').click();

  await expect(tarea('Revisar contrato')).toHaveAttribute('aria-pressed', 'true');
  await expect(tarea('Revisar contrato anterior')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('status')).toHaveText('1 de 4 tareas hechas');
});
