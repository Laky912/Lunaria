# Problemas conocidos y trabajo pendiente

1. La navegación por clic y las colisiones añadidas aún necesitan pruebas interactivas en navegador.
2. Las colisiones son aproximaciones estáticas, no un sistema general de físicas; faltan cercas, edificios completos y muebles.
3. El movimiento por clic utiliza una cuadrícula de 48 px y conectividad ortogonal. No hay suavizado avanzado ni navegación dinámica alrededor de NPC.
4. La base contiene tres zonas exteriores, pero no cafetería, tienda ni vivienda explorables como interiores.
5. Los NPC no tienen rutinas de trabajo, asientos reservados, horarios ni navegación propia.
6. El renderizado de personajes y entorno es procedural y no usa sprites finales.
7. No se han integrado recursos generados por Higgsfield ni audio.
8. La UI y el Canvas requieren pruebas en diferentes resoluciones.
9. El código del juego sigue concentrado en un único `index.html`; conviene modularizarlo sin romper el workflow de Pages.
10. No existe backend ni multijugador real. El proyecto debe describirse como RPG de un jugador hasta implementar y probar la red.
