# Diseño: Ranking de multas

La [spec 003](spec.md) determina los datos y el recorrido. La [spec 001](../001-multas/design.md) aporta la identidad del club y las reglas visuales; la [spec 002](../002-usabilidad-diseno/design.md) aporta la navegación y los patrones de accesibilidad. La captura adjunta orienta la composición del podio, no los datos ni las reglas.

## Identidad visual y disposición

- Mantener el escudo, nombre del club, equipo y selector de temporada en la cabecera actual.
- Fondo claro y contenido centrado con el ancho máximo de las pantallas existentes.
- Diseñar primero para 375 px, sin desplazamiento horizontal.
- Usar azul marino oscuro para el podio y una tarjeta clara con borde sutil para cada puesto de la clasificación.
- No se usan medallas ni colores de oro, plata o bronce. Cada puesto incluye su número en una base escalonada y se distingue mediante su posición y texto.
- Usar la tipografía, escala, radios y sombras existentes. No añadir fotos.
- Usar únicamente iconos Lucide. Guardar SVG individuales y necesarios en `src/assets/icons/`; reutilizar los existentes. No usar CDNs, descargar bibliotecas completas ni añadir dependencias de iconos. Mantener los SVG ligeros y optimizados, con `currentColor` en trazos o rellenos cuando corresponda.
- El icono de trofeo de Ranking y los iconos de Inicio, Hucha y Catálogo de la barra inferior deben ser SVG Lucide locales. No usar emojis ni caracteres Unicode como iconos de interfaz.
- El distintivo circular no aparece en el podio. En las filas de clasificación, las jugadoras muestran su dorsal y el cuerpo técnico el SVG local del cerdito sin dorsal; las capitanas mantienen la pequeña marca «C» sobre su distintivo.

## Cabecera y navegación

- La cabecera muestra la temporada seleccionada con el mecanismo ya existente.
- La barra inferior contiene cuatro destinos: **Inicio · Hucha · Ranking · Catálogo**.
- Ranking usa el icono Lucide `trophy` y el color activo actual. Inicio, Hucha y Catálogo usan iconos Lucide coherentes, reemplazando los símbolos Unicode actuales de esa barra.
- El cuarto destino mantiene una superficie táctil de al menos 44 px y no desplaza ni recorta los otros rótulos en móvil.

## Podio

- Tarjeta destacada con esquinas redondeadas, fondo azul marino y elementos decorativos discretos.
- En la parte superior: «TOP 3 · TEMPORADA 26/27» (la temporada es dinámica) y «Ranking de multas».
- La primera posición ocupa el centro y tiene mayor énfasis visual. La segunda va a la izquierda y la tercera a la derecha.
- Cada posición muestra el nombre, importe total de multas no anuladas y su número; no muestra distintivo circular, dorsal ni icono del cerdito.
- Junto al nombre de una capitana se muestra una «C» blanca dentro de un círculo rojo. No se muestra esta marca para técnicos ni para jugadoras no capitanas.
- El importe se destaca en la primera posición. El texto usa el formato `34,00 €`; el contador usa «9 multas» o «1 multa».
- Las bases escalonadas muestran el número de puesto y apoyan visualmente la jerarquía, sin medallas ni tonos metálicos.
- Si existen una o dos jugadoras, se muestran solo sus puestos, adaptando el podio sin reservar espacios vacíos.
- En estructura accesible, el orden sigue siendo primero, segundo y tercero. La disposición visual no cambia el orden anunciado.

## Clasificación completa

- Debajo del podio, mostrar el título «Clasificación» a la izquierda y el total, por ejemplo «24 integrantes», a la derecha.
- Una fila por cada participante desde la cuarta posición. Cada fila contiene posición, distintivo (dorsal de jugadora o icono de cerdito para técnicos), nombre, número de multas no anuladas e importe total alineado a la derecha. Las capitanas mantienen la «C» sobre su distintivo circular.
- Ordenar de mayor a menor importe total; desempatar por número de multas no anuladas, después por dorsal ascendente para jugadoras antes que técnicos, y finalmente por nombre para técnicos.
- Incluir a todos los participantes con 0,00 € y 0 multas para que el total coincida con las posiciones del ranking.
- Usar tarjetas de fondo blanco, bordes suaves y separación suficiente para lectura y pulsación. La fila es informativa y no necesita acción.
- En pantallas estrechas, permitir que el nombre y el contador ocupen dos líneas sin reducir el objetivo táctil ni ocultar el importe.

## Estados

| Estado | Presentación |
| --- | --- |
| Cargando temporada | Reutilizar «Cargando temporada…» en el área de contenido. |
| Sin participantes | Mostrar «Todavía no hay integrantes registrados». No mostrar un podio vacío. |
| Sin conexión con copia | Mantener encima el aviso actual con fecha o el mensaje genérico y renderizar el ranking de la copia guardada. |
| Error sin copia | Mantener el error de carga actual y la acción «Reintentar». |
| Temporada distinta | Actualizar rótulo, posiciones, importes, contadores y número de integrantes con los datos de la temporada elegida. |

## Accesibilidad

- El título principal de la vista es «Ranking de multas».
- Usar una lista ordenada con posiciones explícitas y texto legible para las filas. El podio y la clasificación forman un único orden comprensible para tecnologías de asistencia.
- Anunciar nombre, posición, importe total y número de multas no anuladas; el distintivo visual es decorativo porque el nombre completo se muestra en la misma fila.
- El contraste de texto y controles cumple AA. El puesto se comunica con su número, nunca solo mediante color.
- Mantener foco visible, orden de lectura, etiquetas y tamaño táctil de al menos 44 px para navegación.
- Respetar zoom y preferencias del sistema; el texto puede crecer sin superponerse ni quedar oculto.
