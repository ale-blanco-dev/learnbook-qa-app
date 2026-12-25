interface Cliente { id: string; nombre: string; ciudad: string }
interface Respuesta { demoraMs: [number, number]; clientes: Cliente[] }

const buscar = document.querySelector<HTMLInputElement>('#buscar')!;
const region = document.querySelector<HTMLElement>('#resultados')!;
const filas = region.querySelector('tbody')!;
const estado = document.querySelector<HTMLElement>('#estado')!;
const versiones = document.querySelectorAll<HTMLInputElement>('input[name="version"]');

const pedida = new URLSearchParams(location.search).get('version');
if (pedida === 'corregida') document.querySelector<HTMLInputElement>('#v-corregida')!.checked = true;
const corregida = () => document.querySelector<HTMLInputElement>('#v-corregida')!.checked;

const normal = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

let ultima = 0;
let pendientes = 0;

function pintar(clientes: Cliente[]) {
  filas.replaceChildren(
    ...clientes.map((c) => {
      const tr = document.createElement('tr');
      tr.dataset.testid = 'fila-cliente';
      for (const valor of [c.id, c.nombre, c.ciudad]) tr.insertCell().textContent = valor;
      return tr;
    }),
  );
}

async function consultar(q: string) {
  const turno = ++ultima;
  pendientes++;
  region.setAttribute('aria-busy', 'true');
  estado.textContent = 'Buscando…';
  let mensaje = '';
  try {
    const r = await fetch(`/lab-data/clientes.json?q=${encodeURIComponent(q)}`);
    if (!r.ok) throw new Error(String(r.status));
    const { demoraMs: [min, max], clientes }: Respuesta = await r.json();
    if (max > 0) await new Promise((ok) => setTimeout(ok, min + Math.random() * (max - min)));

    if (!corregida() || turno === ultima) {
      const hallados = clientes.filter((c) => normal(c.nombre).includes(normal(q)));
      pintar(hallados);
      mensaje = hallados.length === 1 ? '1 cliente' : `${hallados.length} clientes`;
    }
  } catch {
    if (turno === ultima) {
      pintar([]);
      mensaje = 'No se pudo consultar la lista de clientes. Escribe de nuevo para repetir la búsqueda.';
    }
  }
  pendientes--;
  if (pendientes === 0) {
    region.setAttribute('aria-busy', 'false');
    estado.textContent = mensaje || `${filas.rows.length === 1 ? '1 cliente' : `${filas.rows.length} clientes`}`;
  }
}

buscar.addEventListener('input', () => consultar(buscar.value.trim()));
versiones.forEach((v) => v.addEventListener('change', () => consultar(buscar.value.trim())));
consultar('');

export {};
