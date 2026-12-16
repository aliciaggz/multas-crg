# Spec 003: Ranking de multas

## Estado y propósito

Propuesta para añadir una clasificación pública de las jugadoras y el cuerpo técnico según el importe total de sus multas no anuladas durante la temporada seleccionada. La pantalla sigue la referencia visual adjunta y reutiliza los datos y las reglas de las specs 001 y 002.

La [spec 001](../001-multas/spec.md) sigue rigiendo los importes, estados, vencimientos, cobros y temporadas. La [spec 002](../002-usabilidad-diseno/spec.md) sigue rigiendo los perfiles, la navegación, la accesibilidad y el comportamiento sin conexión.

## Objetivos

1. Consultar de un vistazo las tres primeras posiciones y el resto de la clasificación.
2. Comparar el importe total y el número de multas no anuladas por integrante en una temporada.
3. Poder abrir el ranking desde la navegación principal, sin requerir acceso de entrenador.
4. Mantener la pantalla disponible con los datos públicos guardados cuando no hay conexión.

## Definición del ranking

- El ranking corresponde a la temporada seleccionada en la cabecera. Los datos de temporadas distintas no se mezclan.
- Se incluyen las jugadoras y los miembros del cuerpo técnico disponibles en los datos públicos de esa temporada.
- Jugadoras y técnicos comparten una única clasificación y compiten por las mismas posiciones. Los técnicos se identifican con el icono local del cerdito, sin dorsal.
- Para cada jugadora, se consideran todas las multas de esa temporada cuyo estado no sea `anulada`.
- En multas `pagada`, el importe es `importe_cobrado` cuando está disponible y, en registros anteriores que no tengan ese campo, `importe`. En multas pendientes o pendientes de verificar, se muestra el importe vigente según las reglas de vencimiento de la spec 001.
- El total mostrado suma el importe vigente de todas las multas no anuladas. El contador incluye todos esos registros, también los de 0 €.
- No se vuelve a aplicar el multiplicador de capitana a multas ya registradas. El recargo por vencimiento se aplica a las multas sin confirmar como pagadas conforme a las reglas de la spec 001; las pagadas conservan el importe realmente cobrado.
- Se muestran todas las jugadoras y todos los técnicos incluidos en los datos públicos, también quienes no tengan multas no anuladas, con 0,00 € y 0 multas. El contador indica el número de integrantes mostrados.
- Orden principal: importe total de mayor a menor. En caso de empate, más multas no anuladas primero; si persiste, las jugadoras se ordenan por dorsal antes que los técnicos, que se ordenan alfabéticamente por nombre. Todas las posiciones son ordinales y únicas según este orden.

## Recorrido y navegación

- La opción **Ranking** aparece en la barra inferior junto a **Inicio**, **Hucha** y **Catálogo**.
- Al elegir Ranking se abre la pantalla pública `#ranking`; no se requiere PIN. El enlace funciona tanto desde la vista Jugadoras como desde la vista Entrenadores.
- La cabecera conserva el selector de temporada. Al cambiarla, se actualizan el podio, la clasificación y el número de integrantes con los datos de esa temporada.
- Al volver a Inicio, Hucha o Catálogo, la aplicación conserva el comportamiento actual de navegación.
- El ranking no ofrece acciones de escritura ni altera multas, saldos, pagos o hucha.

## Contenido de la pantalla

1. **Podio de tres posiciones**, si hay al menos tres participantes:
   - Tarjeta destacada con el rótulo «TOP 3 · TEMPORADA [temporada]» y el título «Ranking de multas».
   - Primer puesto centrado y elevado visualmente; segundo y tercer puesto a los lados.
   - Cada puesto muestra el nombre, importe total de multas y número de multas no anuladas. El podio no lleva distintivo circular, dorsal ni icono del cerdito.
   - Junto al nombre de una jugadora capitana del podio se muestra una «C» blanca dentro de un círculo rojo. El texto accesible del puesto también la identifica como capitana.
   - Una base escalonada muestra el número de cada posición; no se usan medallas ni colores de oro, plata o bronce.
2. **Clasificación completa**:
   - Título «Clasificación» y número total de integrantes incluidos.
   - Una fila por participante desde la cuarta posición; si hay menos de cuatro, se muestran en esta lista quienes no estén en el podio.
   - Cada fila presenta posición, distintivo (dorsal de jugadora o icono local del cerdito para el cuerpo técnico), nombre, número de multas no anuladas e importe total de multas.
   - Las jugadoras capitanas mantienen la marca «C» en su distintivo circular en estas filas.
   - La lista conserva el orden definido para los empates.
3. **Casos con menos de tres participantes**:
   - El podio presenta únicamente las posiciones disponibles, sin huecos que sugieran jugadoras inexistentes.
   - Cada jugadora aparece una sola vez: en el podio o en la clasificación, nunca en ambos.
4. **Estados de pantalla**:
   - Sin participantes: «Todavía no hay integrantes registrados».
   - Error de carga: se mantiene el mensaje de error y la acción de reintento existentes.
   - Sin conexión: se muestra el aviso existente de datos guardados, con su fecha cuando esté disponible.
   - Temporada cargando: se muestra el estado de carga existente.

## Requisitos visuales y de accesibilidad

- Diseño móvil primero, adaptable desde 375 px y coherente con la identidad del club.
- La tarjeta del podio usa fondo azul marino oscuro y texto claro, con bases escalonadas en tonos neutros y sin medallas ni tonos metálicos; el resto de la pantalla conserva el fondo y las tarjetas claras actuales.
- Los iconos de la pantalla y la navegación usan Lucide exclusivamente. Los SVG se guardan localmente en `src/assets/icons/`; no se cargan desde CDNs ni se añade una biblioteca completa. Reutilizar los SVG existentes y añadir solo los iconos realmente usados.
- Los iconos SVG se mantienen ligeros y optimizados, con `currentColor` en trazos o rellenos cuando corresponda. No usar emojis ni caracteres Unicode como iconos de interfaz.
- En las filas de la clasificación, mostrar el dorsal de las jugadoras en un distintivo circular y el icono Lucide local `piggy-bank` para el cuerpo técnico. El podio no muestra distintivos: junto al nombre de una capitana muestra una «C» blanca en un círculo rojo. No añadir fotos ni datos personales.
- Mostrar importes con el formato monetario `es-ES` y dos decimales.
- El orden del DOM y la lectura asistida siguen el orden de clasificación, independientemente de la composición visual del podio.
- Posiciones, nombres e importes se expresan con texto; no se usan medallas ni colores de oro, plata o bronce para distinguir posiciones.
- Mantener contraste AA, foco visible, controles táctiles de al menos 44 px y etiquetas accesibles. La pantalla no debe producir desplazamiento horizontal.

## Criterios de aceptación

1. Cualquier visitante puede abrir Ranking sin iniciar sesión.
2. Se muestran las jugadoras y el cuerpo técnico disponibles de la temporada seleccionada, incluidos quienes tienen 0,00 € y 0 multas; el contador coincide con las posiciones representadas.
3. Para cada participante, se suman y cuentan todas las multas no anuladas asignadas a su identificador, incluidas las pendientes, pendientes de verificar y de 0 €.
4. Las multas pagadas usan `importe_cobrado` o, si no está disponible, `importe`; las multas sin confirmar como pagadas usan el importe vigente según las reglas de vencimiento.
5. El ranking no vuelve a aplicar el multiplicador de capitana. Las multas ya pagadas conservan el importe realmente cobrado; las no pagadas reflejan el recargo vigente por vencimiento.
6. La clasificación suma las multas no anuladas usando el importe vigente y respeta el orden por importe descendente, número de multas descendente y desempate definido para jugadoras y técnicos.
7. El podio muestra como máximo tres participantes, sin distintivos circulares, con importe y contador; las posiciones restantes aparecen una sola vez en la clasificación completa. Las filas de la clasificación conservan su distintivo correspondiente.
12. Si una jugadora capitana está en el podio, su nombre aparece acompañado por una «C» blanca dentro de un círculo rojo; la marca no se muestra a técnicos ni a jugadoras no capitanas.
8. La selección de otra temporada actualiza íntegramente el ranking sin mezclar datos.
9. En modo avión se muestra el ranking de la copia pública guardada y el aviso de conexión existente.
10. La interfaz se entiende con teclado y lector de pantalla, mantiene el orden semántico de la clasificación y no depende solo del color.
11. La barra inferior identifica Ranking como vista actual y conserva los accesos actuales a Inicio, Hucha y Catálogo.

## Fuera de alcance

- Estadísticas adicionales, tendencias, gráficas o comparaciones entre temporadas.
- Filtros, ordenación manual, búsqueda o exportación.
- Cambios en el catálogo, en el cálculo de las multas, en la hucha o en las operaciones de cobro.
- Escrituras en Supabase o nuevos datos personales.
