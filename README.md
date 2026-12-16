# Generador de paletas | Colorfly Studio

Aplicación web que genera paletas de colores aleatorias de 6, 8 o 9 colores. Es el Proyecto Integrador del Módulo 1 de la carrera Full Stack de Henry.

- **Demo:** https://mauroguzman.github.io/ProyectoM1_MauroGuzman/
- **Uso de IA:** [docs/uso-de-ia.md](docs/uso-de-ia.md)

![Paleta con dos colores bloqueados](docs/capturas/03-colores-bloqueados.png)

## Cómo se usa

1. Elegí el tamaño de la paleta: 6, 8 o 9 colores.
2. Presioná **Generar paleta**. Cada color muestra su código HEX y su valor HSL.
3. Hacé clic en un color para copiar su código HEX.
4. Presioná **Bloquear** en los colores que quieras conservar y volvé a generar: solo cambian los demás.
5. Presioná **Guardar paleta** para conservarla en el navegador. Desde **Paletas guardadas** podés volver a usarla o eliminarla.

Cada acción se confirma con un mensaje breve en la parte inferior de la pantalla.

## Cómo ejecutarla

No hay nada que instalar. Descargá el repositorio y abrí `index.html` en el navegador:

```bash
git clone https://github.com/MauroGuzman/ProyectoM1_MauroGuzman.git
```

También se puede usar la extensión Live Server de VS Code, que recarga la página con cada cambio.

## Cómo desplegarla en GitHub Pages

1. Subí los cambios a la rama `main` con `git push`.
2. En el repositorio de GitHub, entrá en **Settings > Pages**.
3. En **Source** elegí **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guardá.
4. Esperá unos minutos y abrí la dirección de la demo.

En desarrollo se prueban los archivos de la propia computadora. En producción, GitHub Pages sirve los archivos de la rama `main`, así que un cambio se ve en la demo recién después del `git push`.

## Estructura

```
├── index.html              Estructura de la página
├── css/styles.css          Estilos
├── js/colores.js           Genera y convierte colores
├── js/almacenamiento.js    Lee y guarda paletas en localStorage
├── js/app.js               Eventos y actualización de la página
├── img/favicon.svg         Ícono de la pestaña
└── docs/                   Capturas y uso de IA
```

## Decisiones técnicas

- **HSL para generar, HEX para mostrar.** En HSL se puede limitar la saturación y la luminosidad por separado, y así evitar colores casi blancos, negros o grises. Después cada color se convierte a HEX.
- **JavaScript sin librerías y en tres archivos.** `colores.js` no toca la página, por lo que sus funciones se entienden y se prueban por separado. Son scripts comunes, no módulos, para que la app funcione al abrir `index.html` con doble clic.
- **La paleta es un array de objetos.** Cada acción modifica ese array y después se vuelve a dibujar la página a partir de él.
- **Cambiar el tamaño conserva los colores.** Se agregan o se quitan los que hagan falta, y al achicar se quitan primero los que no están bloqueados.
- **El color de cada muestra se asigna desde JavaScript**, porque se conoce recién al generarlo. Los demás estilos están en la hoja externa.

## Accesibilidad

- HTML semántico: `header`, `main`, `section`, `form` y `footer`.
- El selector tiene su `label` asociado.
- Todo se puede usar con el teclado y el foco es visible.
- Los códigos se leen sobre fondo blanco, así el contraste no depende del color generado.
- Los lectores de pantalla anuncian los mensajes (`role="status"`).
- Las animaciones se desactivan si el sistema pide reducir el movimiento.

## Requisitos de la consigna

| Requisito | Dónde está |
| --- | --- |
| Tamaño de 6, 8 o 9 colores | Selector en `index.html`, `ajustarTamano` |
| Colores en HSL y HEX | `generarColor`, `convertirAHex` |
| Mensaje visible | `mostrarToast` |
| Extra: bloquear colores | `regenerarPaleta`, `actualizarBloqueo` |
| Extra: guardar en localStorage | `almacenamiento.js`, `guardarPaleta` |
| Extra: copiar el código HEX | `copiarHex` |
| Extra: animaciones sutiles | `@keyframes aparecer` |

## Capturas

| | |
| --- | --- |
| ![Inicio](docs/capturas/01-inicio.png) | ![Paleta de 9 colores](docs/capturas/02-paleta-de-9.png) |
| ![Mensaje al copiar](docs/capturas/04-copiar-hex.png) | ![Paletas guardadas](docs/capturas/05-paletas-guardadas.png) |

La versión para pantallas chicas está en [06-pantalla-chica.png](docs/capturas/06-pantalla-chica.png).
