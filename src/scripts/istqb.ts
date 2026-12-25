const preguntas = [...document.querySelectorAll<HTMLFormElement>('.pregunta')];
const grupo = document.querySelector<HTMLSelectElement>('#grupo')!;
const puntaje = document.querySelector<HTMLElement>('#puntaje')!;
const repasar = document.querySelector<HTMLButtonElement>('#repasar')!;
const reiniciar = document.querySelector<HTMLButtonElement>('#reiniciar')!;

const entradas = (p: HTMLFormElement) => [...p.querySelectorAll<HTMLInputElement>('input')];
const delGrupo = () => preguntas.filter((p) => !grupo.value || p.dataset.grupo === grupo.value);

function limpiar(p: HTMLFormElement) {
  p.reset();
  delete p.dataset.resultado;
  for (const i of entradas(p)) {
    i.disabled = false;
    delete i.closest<HTMLElement>('.opcion')!.dataset.estado;
    i.parentElement!.querySelector('.marca')!.textContent = '';
  }
  p.querySelector('button')!.hidden = false;
  p.querySelector('.veredicto')!.textContent = '';
  p.querySelector<HTMLElement>('.explicacion')!.hidden = true;
}

function contar() {
  const respondidas = delGrupo().filter((p) => p.dataset.resultado);
  const bien = respondidas.filter((p) => p.dataset.resultado === 'bien').length;
  puntaje.textContent = `Correctas: ${bien} de ${respondidas.length}`;
  repasar.disabled = bien === respondidas.length;
  reiniciar.disabled = respondidas.length === 0;
}

function comprobar(p: HTMLFormElement) {
  const correctas = p.dataset.correctas!.split(',');
  const marcadas = entradas(p).filter((i) => i.checked).map((i) => i.value);
  const veredicto = p.querySelector('.veredicto')!;
  if (marcadas.length !== correctas.length) {
    veredicto.textContent = correctas.length === 1 ? 'Elige una opción.' : `Elige ${correctas.length} opciones. Llevas ${marcadas.length}.`;
    return;
  }
  const bien = marcadas.every((m) => correctas.includes(m));
  p.dataset.resultado = bien ? 'bien' : 'mal';
  for (const i of entradas(p)) {
    const opcion = i.closest<HTMLElement>('.opcion')!;
    const esCorrecta = correctas.includes(i.value);
    if (esCorrecta || i.checked) opcion.dataset.estado = esCorrecta ? 'bien' : 'mal';
    opcion.querySelector('.marca')!.textContent = esCorrecta ? 'Correcta' : i.checked ? 'Tu respuesta' : '';
    i.disabled = true;
  }
  veredicto.textContent = bien ? 'Correcto.' : 'Incorrecto.';
  p.querySelector<HTMLElement>('.explicacion')!.hidden = false;
  p.querySelector('button')!.hidden = true;
  contar();
}

const mostrar = (visibles: HTMLFormElement[]) => preguntas.forEach((p) => (p.hidden = !visibles.includes(p)));

preguntas.forEach((p) => p.addEventListener('submit', (e) => { e.preventDefault(); comprobar(p); }));

grupo.addEventListener('change', () => { mostrar(delGrupo()); contar(); });

repasar.addEventListener('click', () => {
  const falladas = delGrupo().filter((p) => p.dataset.resultado === 'mal');
  falladas.forEach(limpiar);
  mostrar(falladas);
  contar();
  falladas[0].querySelector('input')!.focus();
});

reiniciar.addEventListener('click', () => {
  delGrupo().forEach(limpiar);
  mostrar(delGrupo());
  contar();
  grupo.focus();
});

// Al volver con el botón Atrás, algunos navegadores conservan lo marcado.
preguntas.forEach(limpiar);

export {};
