import { test, expect } from '@playwright/test';

const archivo = (name: string) => ({ name, mimeType: 'text/plain', buffer: Buffer.from('id,valor\n1,50000\n') });

test.beforeEach(async ({ page }) => {
  await page.goto('/labs/controles');
  await page.getByLabel('Título del reporte').fill('Ventas de marzo');
});

test('genera el reporte y permite renombrarlo', async ({ page }) => {
  await page.getByLabel('Ciudad').selectOption({ label: 'Medellín' });
  await page.getByRole('checkbox', { name: 'PSE' }).check();
  await page.getByRole('checkbox', { name: 'Corresponsal' }).check();
  await page.getByLabel('Archivo de soporte').setInputFiles(archivo('ventas.csv'));
  await page.getByRole('button', { name: 'Generar reporte' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Reporte generado. Ciudad: Medellín. Medios: PSE, Corresponsal. Soporte: ventas.csv.',
  );

  const nombre = page.getByTestId('nombre-reporte');
  await nombre.dblclick();
  await page.getByLabel('Nuevo nombre').fill('Ventas Q1');
  await page.getByLabel('Nuevo nombre').press('Enter');
  await expect(nombre).toHaveText('Ventas Q1');
});

test('rechaza un archivo que no es CSV', async ({ page }) => {
  const soporte = page.getByLabel('Archivo de soporte');
  await soporte.setInputFiles(archivo('ventas.txt'));
  await page.getByRole('button', { name: 'Generar reporte' }).click();

  await expect(soporte).toHaveAccessibleDescription('"ventas.txt" no es un archivo CSV.');
  await expect(page.getByRole('status')).toBeEmpty();
});
