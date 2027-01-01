# Rendimiento y compatibilidad

## Entorno objetivo
La implementación debe seguir siendo ligera para ordenadores modestos y funcionar sin GPU dedicada. Se conserva Canvas 2D nativo y no se añaden dependencias de ejecución.

## Costes revisados
- Mundo lógico de 1440 × 960 y Canvas de 960 × 600.
- Navegación por cuadrícula de 30 × 20 celdas.
- Búsqueda BFS solo al seleccionar un destino, no en cada fotograma.
- Colisiones mediante comprobaciones simples contra un conjunto reducido de obstáculos.
- Enemigos y efectos actualizados en el bucle principal ya existente.

## Mediciones
No se han tomado mediciones fiables de FPS, memoria o CPU en navegador en esta iteración. No se declara un objetivo de rendimiento como validado.

## Siguientes comprobaciones
- Medir recorrido continuo por villa, bosque y ruinas.
- Comprobar que la búsqueda de ruta no produce pausas perceptibles.
- Revisar consumo con varios enemigos activos.
- Comprobar escalado y nitidez en resoluciones bajas.
