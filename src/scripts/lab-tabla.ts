interface Pago { id: string; cliente: string; valor: number }
const nombres = ['Ana Rojas', 'Luis Peña', 'Sara Gil', 'Iván Mora', 'Eva Ñustes', 'Óscar Díaz', 'Marta Cano'];
// Valores fijos, con distinta cantidad de cifras para que ordenar como texto dé otro resultado.
const pagos: Pago[] = Array.from({ length: 23 }, (_, i) => ({
  id: `P-${String(i + 1).padStart(3, '0')}`,
  cliente: nombres[(i * 5) % nombres.length],
  valor: ((i * 7919) % 977) * 100 + 500,
}));

const POR_PAGINA = 5;
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const cuerpo = el<HTMLTableSectionElement>('filas');
const botones = document.querySelectorAll<HTMLButtonElement>('button[data-columna]');
const corregida = () => el<HTMLInputElement>('v-corregida').checked;
if (new URLSearchParams(location.search).get('version') === 'corregida') el<HTMLInputElement>('v-corregida').checked = true;

let columna: keyof Pago = 'id';
let sentido: 1 | -1 = 1;
let pagina = 1;
const paginas = Math.ceil(pagos.length / POR_PAGINA);

const comparar = (a: Pago, b: Pago) => {
  const x = a[columna], y = b[columna];
  const orden = typeof x === 'number' && typeof y === 'number' && corregida()
    ? x - y
    : typeof x === 'number' ? (String(x) < String(y) ? -1 : 1) : String(x).localeCompare(String(y), 'es');
  return (orden || a.id.localeCompare(b.id)) * sentido;
};

function dibujar() {
  const visibles = [...pagos].sort(comparar).slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  cuerpo.replaceChildren(...visibles.map((p) => {
    const tr = document.createElement('tr');
    tr.dataset.testid = 'fila-pago';
    for (const texto of [p.id, p.cliente, `$${p.valor.toLocaleString('es-CO')}`]) tr.insertCell().textContent = texto;
    return tr;
  }));
  for (const b of botones) {
    const activa = b.dataset.columna === columna;
    b.closest('th')!.setAttribute('aria-sort', activa ? (sentido === 1 ? 'ascending' : 'descending') : 'none');
    b.querySelector('span')!.textContent = activa ? (sentido === 1 ? '↑' : '↓') : '';
  }
  el('pagina').textContent = `Página ${pagina} de ${paginas}`;
  el<HTMLButtonElement>('anterior').disabled = pagina === 1;
  el<HTMLButtonElement>('siguiente').disabled = pagina === paginas;
}

botones.forEach((b) => b.addEventListener('click', () => {
  const nueva = b.dataset.columna as keyof Pago;
  sentido = nueva === columna ? (sentido === 1 ? -1 : 1) : 1;
  columna = nueva;
  pagina = 1;
  dibujar();
}));
el('anterior').addEventListener('click', () => { pagina--; dibujar(); });
el('siguiente').addEventListener('click', () => { pagina++; dibujar(); });
document.querySelectorAll('input[name="version"]').forEach((r) => r.addEventListener('change', dibujar));
dibujar();

export {};
