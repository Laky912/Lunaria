# Pipeline de recursos visuales

1. Definir función del recurso y escala de uso.
2. Preparar prompt específico en `assets/higgsfield_prompts/`.
3. Confirmar coste y autorización antes de generar en Higgsfield.
4. Descargar el resultado y registrar modelo, fecha, dimensiones y condiciones conocidas.
5. Inspeccionar anatomía, bordes, transparencia, perspectiva y consistencia.
6. Recortar o separar elementos con una herramienta de edición apropiada.
7. Crear sprites/atlas con celdas consistentes cuando proceda.
8. Probar el recurso dentro del Canvas a escala real.
9. Documentar origen y licencia/condiciones conocidas.

No se ha generado ni importado ningún recurso de Higgsfield en esta rama. La primera generación estimada tiene un coste de 0,5 créditos y espera autorización específica.


## Integración V3 — atlas generado

Se generaron cinco hojas con Higgsfield: `village.png`, `player.png`, `npcs.png`, `cafe.png` e `icons.png` en `assets/generated/`. El juego usa el atlas transparente optimizado `assets/generated/lunaria-atlas.webp` (320 × 900 px), organizado en cinco paneles verticales de 320 × 180 px:

- Y=0: aldea y edificios.
- Y=180: personaje principal, cuadrícula de 5 × 4.
- Y=360: habitantes y barista.
- Y=540: mobiliario y módulos de cafetería.
- Y=720: iconos de interfaz e inventario.

`index.html` carga el atlas mediante una ruta relativa y lo dibuja en Canvas con suavizado desactivado. El atlas no requiere llamadas externas. Los iconos de bebidas y objetos ya se dibujan en el mostrador de la cafetería. La integración completa del mobiliario del panel de cafetería y la validación individual de cada frame siguen pendientes.
