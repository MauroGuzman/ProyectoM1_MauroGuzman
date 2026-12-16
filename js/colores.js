// Funciones que solo trabajan con colores: no tocan la página.

function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// h: tono (0 a 359), s: saturación (%), l: luminosidad (%).
// Se evitan los extremos de s y l para no obtener casi blancos, negros o grises.
function generarColor() {
  return {
    h: numeroAleatorio(0, 359),
    s: numeroAleatorio(40, 95),
    l: numeroAleatorio(25, 80),
    bloqueado: false
  };
}

function formatearHsl({ h, s, l }) {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

// Conversión estándar de HSL a HEX: calcula rojo, verde y azul
// y pasa cada uno a base 16 con dos dígitos.
function convertirAHex({ h, s, l }) {
  const saturacion = s / 100;
  const luminosidad = l / 100;
  const amplitud = saturacion * Math.min(luminosidad, 1 - luminosidad);

  const canal = (n) => {
    const k = (n + h / 30) % 12;
    const valor = luminosidad - amplitud * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(valor * 255).toString(16).padStart(2, "0");
  };

  return `#${canal(0)}${canal(8)}${canal(4)}`.toUpperCase();
}

// Reemplaza todos los colores, salvo los bloqueados.
function regenerarPaleta(paleta) {
  return paleta.map((color) => (color.bloqueado ? color : generarColor()));
}

// Agrega o quita colores hasta llegar al tamaño pedido.
// Al achicar, quita primero los últimos que no estén bloqueados.
function ajustarTamano(paleta, tamano) {
  const nueva = [...paleta];

  while (nueva.length < tamano) {
    nueva.push(generarColor());
  }

  while (nueva.length > tamano) {
    const indice = nueva.findLastIndex((color) => !color.bloqueado);
    nueva.splice(indice, 1); // si todos están bloqueados, indice es -1 y quita el último
  }

  return nueva;
}
