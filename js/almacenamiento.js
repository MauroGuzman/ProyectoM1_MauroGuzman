// Lectura y escritura de las paletas guardadas en localStorage.

const CLAVE_PALETAS = "colorfly-paletas";

function leerPaletas() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_PALETAS));
    return Array.isArray(datos) ? datos : [];
  } catch {
    return []; // datos dañados o almacenamiento deshabilitado
  }
}

// Devuelve true si se pudo guardar.
function escribirPaletas(paletas) {
  try {
    localStorage.setItem(CLAVE_PALETAS, JSON.stringify(paletas));
    return true;
  } catch {
    return false;
  }
}
