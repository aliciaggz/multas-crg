# Tareas de la spec 003

Ejecutar una tarea por sesión. Antes de editar, mostrar los archivos previstos. En tareas de reglas, escribir y ejecutar primero los tests y confirmar que fallan antes de implementar. Al cerrar, mostrar el diff, indicar las pruebas y describir la comprobación manual. Los criterios remiten a [spec.md](spec.md#criterios-de-aceptación).

## Fase 1: agregación del ranking

- [ ] **T003-01. Cálculo y orden de cobros.** Crear una función pura que agregue por jugadora los cobros de multas de la temporada y devuelva la clasificación ordenada. Contar solo multas `pagada` con importe cobrado positivo; usar `importe_cobrado` o, si no existe, `importe`. Excluir cuerpo técnico, estados no pagados y cobros de 0 €. Incluir a todas las jugadoras disponibles, también con total cero. Ordenar por importe cobrado descendente, número de cobros descendente y dorsal ascendente; asignar posiciones ordinales. **Tests primero:** cubrir los filtros, el fallback de importe, la agrupación, los ceros y los empates; confirmar el fallo antes de implementar. **Hecho cuando:** el resultado cumple exactamente la definición y los tests pasan. Criterios 2 a 6.

## Fase 2: pantalla y navegación

- [ ] **T003-02. Podio y clasificación completa.** Crear el componente Lit de Ranking con podio para hasta tres jugadoras, filas para las posiciones restantes, total de jugadoras, importes es-ES y contadores. Cubrir una, dos, tres y más jugadoras, además de temporada vacía. **Hecho cuando:** cada jugadora aparece una vez, los datos corresponden a la agregación de T003-01 y no se usan fotos ni iniciales como identificador. Depende de T003-01. Criterios 2, 7 y 10.
- [ ] **T003-03. Ruta, navegación e iconos locales.** Añadir `#ranking`, integrar la pantalla en `crg-app.ts` y añadir la opción Ranking a la barra inferior con el icono Lucide `trophy` e indicador de vista actual. Usar SVG Lucide locales para Inicio, Hucha, Ranking y Catálogo, sustituyendo los símbolos Unicode actuales de esa barra. Guardar solo los SVG necesarios en `src/assets/icons/`; reutilizar los existentes si los hubiera. No usar CDN, descargar una biblioteca completa ni añadir dependencias. **Hecho cuando:** navegar entre las cuatro vistas funciona, ninguna muestra a la vez el contenido de Inicio y Ranking, y los iconos son SVG locales optimizados sin emojis ni caracteres Unicode. Depende de T003-02. Criterio 11.
- [ ] **T003-04. Temporadas, estados y accesibilidad.** Comprobar cambio de temporada, copia sin conexión, carga, error y reintento. Ajustar la composición a 375 px, validar foco, contraste, nombres accesibles y orden semántico. **Hecho cuando:** el ranking refleja solo la temporada elegida y se puede consultar sin conexión; el podio se anuncia en orden descendente aunque su disposición visual sea distinta. Depende de T003-03. Criterios 1, 8, 9 y 10.

## Fase 3: verificación

- [ ] **T003-05. Validación final del ranking.** Ejecutar los tests relacionados y la compilación del proyecto. Revisar visualmente el podio y la lista a 375 px y un ancho mayor; comprobar navegación de teclado, lector de pantalla, temporada alternativa y modo avión. **Hecho cuando:** se cumplen los criterios de aceptación y no se han añadido dependencias, escrituras ni cambios de Supabase. Depende de T003-01, T003-02, T003-03 y T003-04.

## Dependencias

T003-01 → T003-02 → T003-03 → T003-04 → T003-05.

## Pasos manuales

- No hay pasos de ejecución SQL ni configuración de Supabase.
- En T003-04, comprobar la vista a 375 px y en modo avión con una copia pública ya cargada.
- En T003-05, revisar el orden anunciado con el lector de pantalla disponible y confirmar que el podio tiene el mismo orden de clasificación que la lista completa.
