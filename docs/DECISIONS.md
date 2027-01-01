# Decisiones técnicas — Lunaria V2

## Mantener la base del repositorio
Se conserva Canvas 2D y JavaScript nativo, porque es la tecnología real de la rama principal y permite mantener GitHub Pages sin dependencias adicionales.

## Rama de trabajo
Los cambios se aíslan en `codex/lunaria-v2-production` para no modificar directamente `main` durante el desarrollo y las pruebas.

## Navegación
Se añade BFS sobre una cuadrícula de 48 píxeles, con movimiento físico continuo hacia los puntos de la ruta. Se evita teletransportar al jugador. La solución es deliberadamente ligera; una navegación más avanzada requerirá geometría y rutas dinámicas.

## Colisiones
Se utilizan aproximaciones circulares para troncos y rectángulos para ruinas. No se presenta como un motor de físicas completo.

## Guardado
Se cambia el nombre de la clave local a `lunaria-save`, manteniendo lectura fallback de `bruma-save` para no abandonar partidas previas.

## Arte
No se sustituye el renderizado procedural hasta disponer de assets generados, revisados y cortados correctamente. Higgsfield es opcional para que el juego arranque y no se añade dependencia de pago.
