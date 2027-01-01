# Problemas conocidos y trabajo pendiente

1. La navegación por clic y las colisiones añadidas aún necesitan pruebas interactivas en navegador.
2. Las colisiones son aproximaciones estáticas, no un sistema general de físicas; faltan cercas, edificios completos y muebles.
3. El movimiento por clic utiliza una cuadrícula de 48 px y conectividad ortogonal. No hay suavizado avanzado ni navegación dinámica alrededor de NPC.
4. La base contiene tres zonas exteriores y una primera cafetería explorable; faltan interiores de tienda y viviendas.
5. Solo los clientes de la cafetería tienen una rutina básica de cambio de asiento; los NPC principales todavía no tienen horarios ni navegación general.
6. El atlas generado ya se usa para el jugador, NPC y edificios, pero parte del entorno y mobiliario siguen siendo procedurales; las animaciones del atlas necesitan pulido y revisión frame a frame.
7. Los recursos Higgsfield siguen pendientes de generación e integración como sprites y tilesets; tampoco hay audio.
8. La cafetería, la UI y el Canvas requieren pruebas interactivas en diferentes resoluciones.
9. El código del juego sigue concentrado en un único `index.html`; conviene modularizarlo sin romper el workflow de Pages.
10. No existe backend ni multijugador real. El proyecto debe describirse como RPG de un jugador hasta implementar y probar la red.
