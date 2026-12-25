import { test, expect } from '@playwright/test';
import { globSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';

// Todas las páginas que salieron del build, para que ninguna quede sin revisar.
const RUTAS = globSync('**/*.html', { cwd: 'dist', exclude: ['pagefind/**', 'lab-data/**', 'google*.html'] })
  .map((f) => `/${f.replaceAll('\\', '/').replace(/(\/?index)?\.html$/, '')}`);

for (const ruta of RUTAS) {
  for (const ancho of [375, 768, 1280, 1920]) {
    test(`${ruta} a ${ancho}px`, async ({ page }) => {
      const errores: string[] = [];
      page.on('console', (m) => m.type() === 'error' && !(ruta === '/404' && m.text().includes('404')) && errores.push(m.text()));
      page.on('pageerror', (e) => errores.push(e.message));
      page.on('response', (r) => r.status() >= 400 && ruta !== '/404' && errores.push(`${r.status()} ${r.url()}`));

      await page.setViewportSize({ width: ancho, height: 900 });
      await page.goto(ruta);
      await expect(page.locator('h1')).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(desborde).toBe(0);

      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
      expect(errores).toEqual([]);
      await page.screenshot({ path: `test-results/capturas/${ruta.replaceAll('/', '_')}-${ancho}.png`, fullPage: true });
    });
  }
}

test('los enlaces internos existen', async ({ page, request }) => {
  const hallados = new Set<string>();
  for (const ruta of RUTAS) {
    await page.goto(ruta);
    for (const h of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) hallados.add(h);
  }
  for (const h of hallados) expect((await request.get(h)).status(), h).toBe(200);
});

test('en móvil el índice de guías se abre y navega', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/guias/web/tests-flaky');
  await page.locator('summary', { hasText: 'Índice de guías' }).click();
  await page.locator('details').getByRole('link', { name: 'API', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'API' })).toBeVisible();
});

test('el lab con defecto muestra la respuesta vieja cuando llega de última', async ({ page }) => {
  let soltar = () => {};
  const espera = new Promise<void>((ok) => (soltar = ok));
  await page.route('**/lab-data/clientes.json?*', async (route) => {
    const q = new URL(route.request().url()).searchParams.get('q');
    if (q === 'an') await espera;
    await route.fulfill({ json: { demoraMs: [0, 0], clientes: [{ id: '1', nombre: q === 'an' ? 'Ana' : 'Luis', ciudad: '-' }] } });
  });
  await page.goto('/labs/busqueda');
  await page.getByRole('searchbox').fill('an');
  await page.getByRole('searchbox').fill('lu');
  await expect(page.getByTestId('fila-cliente')).toContainText(['Luis']);
  soltar();
  await expect(page.getByTestId('fila-cliente')).toContainText(['Ana']);
});

test('el lab de la tabla ordena los valores como texto cuando tiene el defecto', async ({ page }) => {
  await page.goto('/labs/tabla-ordenable');
  await page.getByRole('button', { name: 'Valor' }).click();
  const valores: number[] = [];
  for (let n = 1; n <= 5; n++) {
    await expect(page.getByRole('status')).toHaveText(`Página ${n} de 5`);
    valores.push(...(await page.getByTestId('fila-pago').locator('td:last-child').allTextContents()).map((v) => Number(v.replace(/\D/g, ''))));
    if (n < 5) await page.getByRole('button', { name: 'Siguiente' }).click();
  }
  expect(valores).toHaveLength(23);
  expect(valores).not.toEqual([...valores].sort((a, b) => a - b));
});
