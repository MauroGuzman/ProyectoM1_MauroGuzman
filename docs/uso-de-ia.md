# Uso de IA en el proyecto

## Herramienta

Claude Code, de Anthropic, trabajando sobre la carpeta del proyecto.

## Prompt utilizado

> esta la carpeta que trabajaremos y el enunciado esta en dentro de la carpeta, tambien debo subirlo a git y demas. Haz todo

## Qué hizo la IA

A partir de ese pedido, la IA leyó la consigna y la guía del proyecto. Con eso escribió la primera versión completa: HTML, CSS, JavaScript, README y este documento. También tomó las capturas de la app y armó los commits.

## Cómo influyó en el proyecto

- Propuso generar los colores en HSL y convertirlos a HEX.
- Separó el JavaScript en tres archivos según su función.
- Incluyó los extras: bloqueo, guardado, copiado y animaciones.

## Qué se probó

La IA probó la app en el navegador y comprobó que:

- se muestran 6, 8 y 9 colores según el tamaño elegido;
- los colores bloqueados se conservan al generar y al cambiar el tamaño;
- la conversión a HEX coincide con la del navegador en 1872 colores, con una diferencia máxima de 1 por canal debida al redondeo;
- guardar, usar y eliminar paletas funciona, y una paleta repetida no se guarda dos veces;
- la app sigue funcionando si los datos guardados están dañados o si no se puede copiar.

En una de las pruebas, la paleta de 6 colores dejaba una tarjeta sola en la segunda fila. Se corrigió usando 3 columnas para 6 y 9 colores, y 4 columnas para 8.
