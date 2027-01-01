# Lunaria — La senda de las luciérnagas

RPG de fantasía 2D para navegador. Esta rama inicia la actualización de la base existente hacia la identidad de **Lunaria**, conservando el juego original y sus sistemas de exploración, combate, equipo y misiones.

## Ejecutar

No requiere instalación ni dependencias de terceros para iniciar:

1. Descarga o clona el repositorio.
2. Abre `index.html` en un navegador moderno.
3. Para desarrollo local, también puedes servir la carpeta con cualquier servidor estático.

La publicación de GitHub Pages utiliza el workflow existente de `.github/workflows/pages.yml`.

## Controles

- **WASD / flechas**: moverse.
- **Clic en el terreno**: caminar hacia un destino alcanzable mediante navegación por cuadrícula.
- **Clic en el personaje**: cancelar el destino.
- **F**: hablar, recoger o interactuar.
- **E**: atacar.
- **Espacio**: habilidad.
- **I**: mochila/equipo.
- **J**: diario y misiones.
- **Escape**: pausa y cancelar movimiento.

## Guardado

El progreso se guarda en el almacenamiento local del navegador. La actualización utiliza la clave `lunaria-save` y conserva la lectura de partidas anteriores guardadas con `bruma-save`.

## Estado real del proyecto

La base actual es un RPG de un jugador en Canvas 2D. Incluye zonas exteriores, combate, enemigos, botín, equipo, misiones y guardado local. No dispone todavía de servidor, multijugador real, MMO, cafetería explorable ni rutinas completas de NPC. Consulta `docs/FEATURES.md` y `docs/KNOWN_ISSUES.md` para el estado detallado.

## Higgsfield y recursos

Los prompts de producción están en `assets/higgsfield_prompts/`. Se han generado con Higgsfield cinco hojas de arte (aldea, personaje, habitantes, cafetería e iconos). Sus exportaciones están en `assets/generated/` y el atlas transparente `assets/generated/lunaria-atlas.webp` ya se carga dentro del juego para el personaje, NPC y edificios de la villa. El juego no depende de servicios externos para cargar estos recursos.

## Documentación

- `docs/PROJECT_AUDIT_V2.md`: auditoría del repositorio remoto.
- `docs/CONTROLS.md`: controles y navegación.
- `docs/TEST_PLAN.md`: pruebas reproducibles pendientes/de verificación.
- `docs/ART_BIBLE.md`: dirección visual objetivo.
- `docs/ASSET_PIPELINE.md`: flujo de integración de arte.
- `docs/WORKLOG_V2.md`: cambios de esta iteración.
