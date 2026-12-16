// Conecta los eventos del usuario con lo que se ve en la página.

const formulario = document.querySelector("#formulario");
const selectorTamano = document.querySelector("#tamano");
const botonGuardar = document.querySelector("#guardar");
const listaPaleta = document.querySelector("#paleta");
const listaGuardadas = document.querySelector("#guardadas");
const tituloGuardadas = document.querySelector("#titulo-guardadas");
const avisoSinGuardadas = document.querySelector("#sin-guardadas");
const toast = document.querySelector("#toast");

let paleta = [];
let temporizadorToast;

// ---------- Ayudas ----------

function mostrarToast(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("visible");
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => toast.classList.remove("visible"), 2500);
}

function crearElemento(etiqueta, clase, texto = "") {
  const elemento = document.createElement(etiqueta);
  elemento.className = clase;
  elemento.textContent = texto;
  return elemento;
}

function crearBoton(clase, texto, alHacerClic) {
  const boton = crearElemento("button", clase, texto);
  boton.type = "button";
  boton.addEventListener("click", alHacerClic);
  return boton;
}

async function copiarHex(hex) {
  try {
    await navigator.clipboard.writeText(hex);
    mostrarToast(`Copiaste ${hex}`);
  } catch {
    mostrarToast(`No se pudo copiar. El código es ${hex}`);
  }
}

// ---------- Paleta actual ----------

function actualizarBloqueo(tarjeta, boton, color) {
  tarjeta.classList.toggle("bloqueada", color.bloqueado);
  boton.textContent = color.bloqueado ? "Desbloquear" : "Bloquear";
  boton.append(crearElemento("span", "solo-lector", ` ${convertirAHex(color)}`));
}

function crearTarjeta(color) {
  const hex = convertirAHex(color);
  const tarjeta = crearElemento("li", "tarjeta");

  const muestra = crearBoton("muestra", "", () => copiarHex(hex));
  muestra.style.backgroundColor = hex;
  muestra.title = "Copiar código HEX";
  muestra.setAttribute("aria-label", `Copiar ${hex}`);

  const botonBloqueo = crearBoton("boton", "", () => {
    color.bloqueado = !color.bloqueado;
    actualizarBloqueo(tarjeta, botonBloqueo, color);
    mostrarToast(color.bloqueado ? `Bloqueaste ${hex}` : `Desbloqueaste ${hex}`);
  });
  actualizarBloqueo(tarjeta, botonBloqueo, color);

  const datos = crearElemento("div", "datos");
  datos.append(
    crearElemento("span", "codigo-hex", hex),
    crearElemento("span", "codigo-hsl", formatearHsl(color)),
    botonBloqueo
  );

  tarjeta.append(muestra, datos);
  return tarjeta;
}

function mostrarPaleta() {
  listaPaleta.dataset.cantidad = paleta.length; // el CSS elige las columnas con este dato
  listaPaleta.replaceChildren(...paleta.map(crearTarjeta));
}

// ---------- Paletas guardadas ----------

function guardarPaleta() {
  const guardadas = leerPaletas();
  const colores = paleta.map(({ h, s, l }) => ({ h, s, l }));
  const yaExiste = guardadas.some((otra) => JSON.stringify(otra) === JSON.stringify(colores));

  if (yaExiste) {
    mostrarToast("Esta paleta ya está guardada");
    return;
  }

  const seGuardo = escribirPaletas([colores, ...guardadas]);
  mostrarToast(seGuardo ? "Paleta guardada" : "No se pudo guardar la paleta");
  mostrarGuardadas();
}

function usarPaleta(colores) {
  paleta = colores.map((color) => ({ ...color, bloqueado: false }));
  selectorTamano.value = String(paleta.length);
  mostrarPaleta();
  mostrarToast("Paleta cargada");
}

function eliminarPaleta(indice) {
  const seElimino = escribirPaletas(leerPaletas().filter((_, i) => i !== indice));
  mostrarToast(seElimino ? "Paleta eliminada" : "No se pudo eliminar la paleta");
  mostrarGuardadas();
  tituloGuardadas.focus(); // el botón que tenía el foco ya no existe
}

function crearGuardada(colores, indice) {
  const codigos = colores.map(convertirAHex);
  const fila = crearElemento("li", "guardada");

  const tira = crearElemento("div", "tira");
  tira.setAttribute("role", "img");
  tira.setAttribute("aria-label", `Paleta ${indice + 1}: ${codigos.join(", ")}`);
  codigos.forEach((hex) => {
    const franja = document.createElement("span");
    franja.style.backgroundColor = hex;
    tira.append(franja);
  });

  const botonUsar = crearBoton("boton", "Usar", () => usarPaleta(colores));
  const botonEliminar = crearBoton("boton", "Eliminar", () => eliminarPaleta(indice));
  [botonUsar, botonEliminar].forEach((boton) => {
    boton.append(crearElemento("span", "solo-lector", ` paleta ${indice + 1}`));
  });

  fila.append(tira, botonUsar, botonEliminar);
  return fila;
}

function mostrarGuardadas() {
  const guardadas = leerPaletas();
  avisoSinGuardadas.hidden = guardadas.length > 0;
  listaGuardadas.replaceChildren(...guardadas.map(crearGuardada));
}

// ---------- Eventos e inicio ----------

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita que el formulario recargue la página

  if (paleta.every((color) => color.bloqueado)) {
    mostrarToast("Todos los colores están bloqueados");
    return;
  }

  paleta = regenerarPaleta(paleta);
  mostrarPaleta();
  mostrarToast(`Nueva paleta de ${paleta.length} colores`);
});

selectorTamano.addEventListener("change", () => {
  paleta = ajustarTamano(paleta, Number(selectorTamano.value));
  mostrarPaleta();
  mostrarToast(`Paleta de ${paleta.length} colores`);
});

botonGuardar.addEventListener("click", guardarPaleta);

paleta = ajustarTamano([], Number(selectorTamano.value));
mostrarPaleta();
mostrarGuardadas();
