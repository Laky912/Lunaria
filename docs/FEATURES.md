# Estado de funciones — Lunaria V2

Los estados reflejan inspección de código, no sustituyen las pruebas interactivas.

| Función | Estado | Observación |
|---|---|---|
| Inicio de partida | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | Menú y creación de partida presentes en la base. |
| Guardado local | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | Persistencia mediante localStorage; lectura compatible con la clave antigua. |
| Movimiento con teclado | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | WASD, QASD heredado y flechas. |
| Movimiento por clic | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | BFS en cuadrícula y desplazamiento continuo; falta prueba en navegador. |
| Colisiones de árboles | PARCIAL | Aproximación circular estática en villa y bosque. |
| Colisiones de ruinas | PARCIAL | Rectángulos estáticos aproximados. |
| Cámara | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | Seguimiento y límites existentes en el render. |
| Combate | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | Ataque, habilidad, enemigos, daño y botín ya existían. |
| Inventario/equipo | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | Mochila, equipo y consumibles ya existían. |
| Misiones | IMPLEMENTADA SIN VALIDACIÓN COMPLETA | Cadena de encargos y recompensas ya existentes. |
| Interior de cafetería | IMPLEMENTADO SIN VALIDACIÓN COMPLETA | Se puede entrar desde la plaza; hay mobiliario, barra, mesas, salida y colisiones básicas. |
| Cafetería/barista/clientes | PARCIAL | Alma atiende pedidos de infusión y café; tres clientes recorren asientos con rutinas sencillas. |
| Rutinas de NPC | PARCIAL | Los clientes del café alternan entre mesas; los NPC de la plaza siguen fijos. |
| Arte generado e integrado | PARCIAL | Cinco hojas Higgsfield generadas; atlas transparente integrado para personaje, NPC, edificios e iconos del mostrador. Faltan más recortes, animaciones y sustitución completa del arte procedural. |
| Audio | PENDIENTE | No se han integrado archivos de audio. |
| Multijugador real | PENDIENTE | Sin servidor, autenticación ni sincronización. |
| Pruebas de navegador | PENDIENTE | Sintaxis JavaScript validada; falta smoke test interactivo en navegador. |
