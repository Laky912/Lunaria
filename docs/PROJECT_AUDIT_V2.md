# Auditoría técnica — Lunaria V2

## Fuente inspeccionada
- Repositorio: `Laky912/Lunaria`.
- Rama base: `main`.
- Commit de partida: `2ad264eabbefd42a50997d7571f02ddbf56da95b`.
- Rama de trabajo: `codex/lunaria-v2-production`.
- Motor: Canvas 2D nativo en navegador, JavaScript sin framework.
- Punto de entrada: `index.html`, con CSS y lógica integrados en el mismo archivo.
- Canvas lógico: 960 × 600; mundo de juego: 1440 × 960.
- Dependencias de ejecución: ninguna obligatoria; el estilo tipográfico externo es una mejora opcional.

## Estado observado en el código inicial
El juego existente se presentaba como BRUMA. Contenía tres mapas exteriores (villa, bosque y ruinas), movimiento por teclado, combate, enemigos, recolección de plantas, cofres, equipo, encargos y guardado local. La estructura no tenía escenas interiores ni sistema real de multijugador.

La inspección estática encontró movimiento directo por teclado sin colisión con geometría del mundo y sin navegación por clic. Los NPC de la aldea eran posiciones fijas; no había rutinas de cafetería, clientes sentados ni barista. No se encontró suite automatizada de pruebas.

## Cambios de esta iteración
- Rebranding visible a Lunaria.
- Migración de lectura de guardado: se prioriza `lunaria-save` y se admite como fallback `bruma-save`.
- Se añade movimiento por clic con búsqueda de ruta en cuadrícula.
- Se añaden límites y colisiones aproximadas para árboles y estructuras de ruinas.
- Se evita ocultar árboles cercanos al jugador en el bosque, ya que ahora forman parte de la geometría bloqueante.
- Se actualizan las instrucciones de uso y controles.

## Límites de la auditoría
No se ha podido ejecutar una sesión de navegador interactiva en este entorno durante esta iteración. Por tanto, los cambios de navegación y colisión quedan como implementados sin validación completa hasta ejecutar el plan de `docs/TEST_PLAN.md`.
