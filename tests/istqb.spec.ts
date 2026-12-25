import { test, expect, type Page } from '@playwright/test';
import { GRUPOS } from '../src/preguntas';

const todas = GRUPOS.flatMap((g) => g.preguntas);
const responder = async (page: Page, id: string, opciones: number[]) => {
  const p = page.getByTestId(`pregunta-${id}`);
  for (const i of opciones) await p.locator(`input[value="${i}"]`).check();
  await p.getByRole('button', { name: 'Comprobar' }).click();
  return p;
};

test('los datos son coherentes', () => {
  expect(new Set(todas.map((p) => p.id)).size).toBe(todas.length);
  for (const p of todas) {
    expect(new Set(p.opciones).size, p.id).toBe(p.opciones.length);
    expect(p.correctas.every((c) => c >= 0 && c < p.opciones.length), p.id).toBe(true);
    if (p.correctas.length > 1) expect(p.enunciado, p.id).toContain('DOS');
  }
});

test.describe('simulador', () => {
  test.beforeEach(({ page }) => page.goto('/istqb').then(() => {}));

  test('no revela nada antes de comprobar', async ({ page }) => {
    const p = page.getByTestId('pregunta-f1');
    await p.locator('input[value="1"]').check();
    await expect(p.locator('[data-estado]')).toHaveCount(0);
    await expect(p.locator('.explicacion')).toBeHidden();
    await expect(page.getByRole('status')).toHaveText('Correctas: 0 de 0');
  });

  test('correcta e incorrecta suman al puntaje', async ({ page }) => {
    const bien = await responder(page, 'f1', [0]);
    await expect(bien).toContainText('Correcto.');
    await expect(bien.locator('.explicacion')).toBeVisible();
    const mal = await responder(page, 'f2', [0]);
    await expect(mal).toContainText('Incorrecto.');
    await expect(mal.locator('[data-estado="bien"]')).toContainText('Error, defecto, fallo');
    await expect(page.getByRole('status')).toHaveText('Correctas: 1 de 2');
  });

  test('una selección múltiple parcial no se califica', async ({ page }) => {
    const p = await responder(page, 'f4', [0]);
    await expect(p).toContainText('Elige 2 opciones. Llevas 1.');
    await expect(page.getByRole('status')).toHaveText('Correctas: 0 de 0');
    await responder(page, 'f4', [1]);
    await expect(p).toContainText('Correcto.');
  });

  test('sin marcar nada pide una opción', async ({ page }) => {
    await expect(await responder(page, 'f1', [])).toContainText('Elige una opción.');
  });

  test('repasar deja solo las falladas y reiniciar borra todo', async ({ page }) => {
    await responder(page, 'f1', [0]);
    await responder(page, 'f2', [0]);
    await page.getByRole('button', { name: 'Repasar falladas' }).click();
    await expect(page.locator('.pregunta:visible')).toHaveCount(1);
    await responder(page, 'f2', [1]);
    await expect(page.getByRole('status')).toHaveText('Correctas: 2 de 2');
    await expect(page.getByRole('button', { name: 'Repasar falladas' })).toBeDisabled();
    await page.getByRole('button', { name: 'Reiniciar' }).click();
    await expect(page.locator('.pregunta:visible')).toHaveCount(todas.length);
    await expect(page.getByRole('status')).toHaveText('Correctas: 0 de 0');
    await expect(page.locator('input:checked')).toHaveCount(0);
  });

  test('el tema filtra preguntas y puntaje', async ({ page }) => {
    await responder(page, 'f1', [0]);
    await page.getByLabel('Tema', { exact: true }).selectOption('agile');
    await expect(page.locator('.pregunta:visible')).toHaveCount(GRUPOS.find((g) => g.id === 'agile')!.preguntas.length);
    await expect(page.getByRole('status')).toHaveText('Correctas: 0 de 0');
  });

  test('todas las respuestas declaradas se califican como correctas', async ({ page }) => {
    for (const p of todas) await responder(page, p.id, p.correctas);
    await expect(page.getByRole('status')).toHaveText(`Correctas: ${todas.length} de ${todas.length}`);
  });
});
