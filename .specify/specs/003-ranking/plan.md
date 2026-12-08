# Plan técnico de la spec 003

La [spec](spec.md) define el ranking. Las [reglas de negocio](../001-multas/spec.md) y la [navegación y accesibilidad](../002-usabilidad-diseno/spec.md) existentes siguen vigentes.

## Arquitectura

Se mantienen Lit, Vite, TypeScript, Vitest y la lectura pública actual de Supabase. El ranking se calcula en el cliente a partir de la temporada ya cargada; no requiere una tabla, RPC, migración ni permiso nuevo.

| Área | Archivos de partida | Cambio previsto |
| --- | --- | --- |
| Cálculo y orden | `src/lib/presentacion.ts`, `src/lib/destinatarios.ts`, `src/data/temporadas-demo.ts` | Añadir una función pura que agregue cobros por jugadora y devuelva filas ordenadas según la spec. Reutilizar `importeAbonado` y los tipos existentes. |
| Pantalla | `src/components/crg-app.ts`, componente de ranking nuevo | Añadir el componente Lit de Ranking y mostrarlo para la ruta `#ranking`, con la temporada y la fecha actual ya disponibles en la aplicación. |
| Navegación e iconos | `src/components/crg-app.ts`, `src/assets/icons/` | Añadir el cuarto elemento a la navegación inferior y marcarlo como actual en `#ranking`. Usar SVG Lucide locales para los cuatro destinos de navegación, sustituyendo los iconos Unicode actuales de esa barra. |
| Verificación | Tests Vitest de la nueva función y comprobaciones de interfaz existentes | Cubrir estados de multa, importes cobrados, temporadas, empates, posiciones y casos con menos de tres jugadoras. |

## Cálculo

- Crear una función pura en `src/lib/ranking.ts` que reciba los datos de una temporada y devuelva una fila por jugadora disponible, con posición, total cobrado y número de multas cobradas.
- Recorrer solo multas con estado `pagada`. Resolver el importe con `importeAbonado`, descartar importes no positivos y agrupar por la referencia `jugadora_id`. Ignorar las multas destinadas al cuerpo técnico.
- Incluir las jugadoras sin multas cobradas con total y contador a cero.
- Ordenar por total cobrado descendente, contador descendente y dorsal ascendente. Asignar posiciones después de ordenar.
- No incorporar la fecha actual en el cálculo: un cobro confirmado conserva el importe almacenado y no debe cambiar al vencer el plazo original de la multa.
- No añadir ni modificar campos del modelo ni el contenido de la copia sin conexión: la lectura pública actual ya incluye jugadoras, multas y la temporada seleccionada.

## Integración de interfaz

- Crear `src/components/crg-ranking.ts` siguiendo el patrón de los componentes Lit actuales. Recibe la temporada y presenta podio, clasificación, contador y estados vacíos.
- Registrar el componente desde `crg-app.ts`, añadir la ruta `#ranking` y evitar que el contenido de Inicio se renderice simultáneamente.
- Añadir a la navegación el icono Lucide `trophy` y el enlace `#ranking`; usar también iconos Lucide locales para Inicio, Hucha y Catálogo, sustituyendo los símbolos Unicode actuales de esa barra. Ajustar la cuadrícula de tres a cuatro elementos conservando las áreas táctiles y el indicador `aria-current`.
- Guardar únicamente los SVG necesarios en `src/assets/icons/`. Reutilizar SVG locales si existen; no cargar CDN, añadir dependencias de iconos ni descargar bibliotecas completas. Mantener los SVG ligeros y optimizados, usando `currentColor` cuando corresponda.
- Mantener la selección de temporada, el aviso sin conexión, los errores de carga, los perfiles y el encabezado existentes.
- Representar el podio visualmente como en la captura, pero conservar el orden semántico descendente y el dorsal como identificador, conforme al diseño vigente.

## Pruebas y validación

- Escribir primero los tests de agregación y orden. Ejecutarlos y confirmar que fallan por la ausencia de la función antes de implementarla.
- Cubrir multas pagadas con `importe_cobrado`, registros antiguos sin ese campo, pagos pendientes de verificar, pendientes, anulados, multas de 0 €, multas de cuerpo técnico y jugadoras sin cobros.
- Comprobar el orden y las posiciones con importes iguales, contadores iguales, dorsales distintos y distinto número de jugadoras.
- Verificar las vistas a 375 px, navegación por teclado, anuncio de posición/importe/contador, temporada alternativa y modo sin conexión.
- Ejecutar los tests relacionados y la compilación existentes, sin añadir dependencias.

## Supabase y puesta en marcha

No se requieren scripts SQL ni cambios en Supabase. El ranking es una presentación de datos que ya están disponibles públicamente. No se requieren pasos manuales de base de datos.
