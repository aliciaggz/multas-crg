# Spec 003: Ranking de multas

## Estado y propósito

Propuesta para añadir una clasificación pública de las jugadoras según el dinero efectivamente cobrado en multas durante la temporada seleccionada. La pantalla sigue la referencia visual adjunta y reutiliza los datos y las reglas de las specs 001 y 002.

La [spec 001](../001-multas/spec.md) sigue rigiendo los importes, estados, vencimientos, cobros y temporadas. La [spec 002](../002-usabilidad-diseno/spec.md) sigue rigiendo los perfiles, la navegación, la accesibilidad y el comportamiento sin conexión.

## Objetivos

1. Consultar de un vistazo las tres primeras posiciones y el resto de la clasificación.
2. Comparar importes realmente cobrados y número de multas cobradas por jugadora en una temporada.
3. Poder abrir el ranking desde la navegación principal, sin requerir acceso de entrenador.
4. Mantener la pantalla disponible con los datos públicos guardados cuando no hay conexión.

## Definición del ranking

- El ranking corresponde a la temporada seleccionada en la cabecera. Los datos de temporadas distintas no se mezclan.
- Solo se incluyen jugadoras disponibles en los datos públicos de esa temporada. No se incluyen los miembros del cuerpo técnico.
- Para cada jugadora, se consideran las multas de esa temporada cuyo estado sea `pagada` y cuyo importe cobrado sea mayor que 0 €. El importe cobrado es `importe_cobrado` cuando está disponible y, en registros anteriores que no tengan ese campo, `importe`.
- El total mostrado es la suma de esos importes cobrados. El número de multas es el número de registros que contribuyen a esa suma.
- Las multas pendientes, pendientes de verificar y anuladas no contribuyen al total ni al contador. Las multas de 0 € tampoco cuentan como cobros.
- No se vuelve a aplicar el multiplicador de capitana ni el recargo por vencimiento al calcular el ranking: se usan los importes efectivamente cobrados que constan en cada multa.
- Se muestran todas las jugadoras de la temporada, también quienes no tengan cobros, con 0,00 € y 0 multas. El contador de la cabecera indica el número de jugadoras mostradas.
- Orden principal: importe cobrado de mayor a menor. En caso de empate, más multas cobradas primero y, si persiste, dorsal ascendente. Todas las posiciones son ordinales y únicas según este orden.

## Recorrido y navegación

- La opción **Ranking** aparece en la barra inferior junto a **Inicio**, **Hucha** y **Catálogo**.
- Al elegir Ranking se abre la pantalla pública `#ranking`; no se requiere PIN. El enlace funciona tanto desde la vista Jugadoras como desde la vista Entrenadores.
- La cabecera conserva el selector de temporada. Al cambiarla, se actualizan el podio, la clasificación y el número de jugadoras con los datos de esa temporada.
- Al volver a Inicio, Hucha o Catálogo, la aplicación conserva el comportamiento actual de navegación.
- El ranking no ofrece acciones de escritura ni altera multas, saldos, pagos o hucha.

## Contenido de la pantalla

1. **Podio de tres posiciones**, si hay al menos tres jugadoras:
   - Tarjeta destacada con el rótulo «TOP 3 · TEMPORADA [temporada]» y el título «Ranking de multas».
   - Primer puesto centrado y elevado visualmente; segundo y tercer puesto a los lados.
   - Cada puesto muestra dorsal, marca de capitana cuando corresponda, nombre, importe cobrado y número de multas cobradas.
   - Oro, plata y bronce distinguen los puestos, siempre acompañados por el número de posición y texto legible.
2. **Clasificación completa**:
   - Título «Clasificación» y número de jugadoras incluidas.
   - Una fila por jugadora desde la cuarta posición; si hay menos de cuatro, se muestran en esta lista las que no estén en el podio.
   - Cada fila presenta posición, dorsal, nombre, número de multas cobradas e importe cobrado.
   - La lista conserva el orden definido para los empates.
3. **Casos con menos de tres jugadoras**:
   - El podio presenta únicamente las posiciones disponibles, sin huecos que sugieran jugadoras inexistentes.
   - Cada jugadora aparece una sola vez: en el podio o en la clasificación, nunca en ambos.
4. **Estados de pantalla**:
   - Sin jugadoras: «Todavía no hay jugadoras registradas».
   - Error de carga: se mantiene el mensaje de error y la acción de reintento existentes.
   - Sin conexión: se muestra el aviso existente de datos guardados, con su fecha cuando esté disponible.
   - Temporada cargando: se muestra el estado de carga existente.

## Requisitos visuales y de accesibilidad

- Diseño móvil primero, adaptable desde 375 px y coherente con la identidad del club.
- La tarjeta del podio usa fondo azul marino oscuro, texto claro y detalles de color para oro, plata y bronce; el resto de la pantalla conserva el fondo y las tarjetas claras actuales.
- Los iconos de la pantalla y la navegación usan Lucide exclusivamente. Los SVG se guardan localmente en `src/assets/icons/`; no se cargan desde CDNs ni se añade una biblioteca completa. Reutilizar los SVG existentes y añadir solo los iconos realmente usados.
- Los iconos SVG se mantienen ligeros y optimizados, con `currentColor` en trazos o rellenos cuando corresponda. No usar emojis ni caracteres Unicode como iconos de interfaz.
- Usar el dorsal como identificador visual circular, siguiendo la guía de diseño vigente; no usar fotos ni añadir datos personales.
- Mostrar importes con el formato monetario `es-ES` y dos decimales.
- El orden del DOM y la lectura asistida siguen el orden de clasificación, independientemente de la composición visual del podio.
- Posiciones, nombres e importes se expresan con texto; el color nunca es la única señal.
- Mantener contraste AA, foco visible, controles táctiles de al menos 44 px y etiquetas accesibles. La pantalla no debe producir desplazamiento horizontal.

## Criterios de aceptación

1. Cualquier visitante puede abrir Ranking sin iniciar sesión.
2. Se muestran las jugadoras de la temporada seleccionada, incluidas las que tienen 0,00 € y 0 multas; el contador coincide con las filas y posiciones representadas.
3. Para cada jugadora, solo se suman y cuentan multas pagadas con importe cobrado positivo. Los pagos pendientes de verificar, pendientes, anulados y de 0 € no se incluyen.
4. Los registros con `importe_cobrado` usan ese importe; los registros que carecen de él usan `importe`.
5. El ranking no aplica otra vez multiplicadores ni recargos por vencimiento a los importes ya cobrados.
6. La clasificación respeta el orden por importe descendente, número de multas descendente y dorsal ascendente.
7. El podio muestra como máximo tres jugadoras, con importe y contador; las posiciones restantes aparecen una sola vez en la clasificación completa.
8. La selección de otra temporada actualiza íntegramente el ranking sin mezclar datos.
9. En modo avión se muestra el ranking de la copia pública guardada y el aviso de conexión existente.
10. La interfaz se entiende con teclado y lector de pantalla, mantiene el orden semántico de la clasificación y no depende solo del color.
11. La barra inferior identifica Ranking como vista actual y conserva los accesos actuales a Inicio, Hucha y Catálogo.

## Fuera de alcance

- Ranking de entrenadores o cuerpo técnico.
- Estadísticas adicionales, tendencias, gráficas o comparaciones entre temporadas.
- Filtros, ordenación manual, búsqueda o exportación.
- Cambios en el catálogo, en el cálculo de las multas, en la hucha o en las operaciones de cobro.
- Escrituras en Supabase o nuevos datos personales.
