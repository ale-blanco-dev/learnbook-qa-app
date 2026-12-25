interface Hallazgo { url: string; excerpt: string; meta: { title: string } }
interface Pagefind { init(): Promise<void>; search(q: string): Promise<{ results: { data(): Promise<Hallazgo> }[] }> }

const q = document.querySelector<HTMLInputElement>('#q')!;
const estado = document.querySelector<HTMLElement>('#estado')!;
const lista = document.querySelector<HTMLElement>('#resultados')!;
const ruta = '/pagefind/pagefind.js';
let motor: Promise<Pagefind> | undefined;
let turno = 0;

const cargar = () => (motor ??= import(/* @vite-ignore */ ruta).then(async (m: Pagefind) => (await m.init(), m)));

const normal = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const coincide = (texto: string, extracto: string) =>
  [...extracto.matchAll(/<mark>(.*?)<\/mark>/g)].some(([, m]) =>
    normal(texto).split(/\s+/).some((palabra) => normal(m).includes(palabra.slice(0, 4))));

async function buscar() {
  const texto = q.value.trim();
  const mio = ++turno;
  history.replaceState(null, '', texto ? `?q=${encodeURIComponent(texto)}` : location.pathname);
  if (!texto) { lista.replaceChildren(); estado.textContent = ''; return; }
  try {
    const { results } = await (await cargar()).search(texto);
    let datos = await Promise.all(results.slice(0, 15).map((r) => r.data()));
    // Si nada coincide, Pagefind recorta la palabra hasta que algo aparezca. Esos resultados no sirven.
    if (!datos.some((d) => coincide(texto, d.excerpt))) datos = [];
    if (mio !== turno) return; // ya hay una búsqueda más nueva
    lista.replaceChildren(...datos.map((d) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = d.url.replace(/\/$/, '');
      a.textContent = d.meta.title;
      const p = document.createElement('p');
      p.innerHTML = d.excerpt; // Pagefind entrega el texto escapado, solo con <mark>
      li.append(a, p);
      return li;
    }));
    estado.textContent = datos.length === 0 ? `Nada coincide con "${texto}". Prueba con una sola palabra.`
      : results.length > 15 ? `Los 15 primeros de ${results.length} resultados`
      : datos.length === 1 ? '1 resultado' : `${datos.length} resultados`;
  } catch {
    motor = undefined;
    if (mio === turno) estado.textContent = 'No se pudo cargar el buscador. Revisa la conexión y vuelve a intentarlo.';
  }
}

document.querySelector('#formulario')!.addEventListener('submit', (e) => { e.preventDefault(); buscar(); });
q.addEventListener('input', buscar);
q.value = new URLSearchParams(location.search).get('q') ?? '';
if (q.value) buscar();

export {};
