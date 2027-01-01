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
| Interiores | PENDIENTE | No hay escenas interiores conectadas en la rama base. |
| Cafetería/barista/clientes | PENDIENTE | No existe localización interior ni rutina de servicio. |
| Rutinas de NPC | PENDIENTE | Los NPC principales permanecen en posiciones fijas. |
| Arte final integrado | PENDIENTE | Renderizado procedural; prompts preparados, assets no generados. |
| Audio | PENDIENTE | No se han integrado archivos de audio. |
| Multijugador real | PENDIENTE | Sin servidor, autenticación ni sincronización. |
| Pruebas de navegador | PENDIENTE | Deben ejecutarse según `docs/TEST_PLAN.md`. |
