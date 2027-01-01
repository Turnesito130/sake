# Estado de desarrollo de SAKE

Última actualización: 2027-01-01.

## Hito 0.1 — primer prototipo WebGL

**Implementado en el repositorio:**
- [x] Entrada del juego en `index.html`.
- [x] Renderizado 3D con WebGL nativo; no usa CDN ni descarga librerías.
- [x] Entorno urbano básico construido con geometría procedural.
- [x] Zona de skatepark con plataformas, bancos, rampas inclinadas y barandillas visuales.
- [x] Personaje y tabla representados en 3D.
- [x] Cámara de seguimiento en tercera persona y control de cámara con ratón.
- [x] Movimiento básico con WASD, impulso y salto.
- [x] Bajarse de la tabla, caminar, recogerla cerca e invocarla con R.
- [x] Trucos iniciales asignados a 1, 2 y 3 con puntuación sencilla.
- [x] Indicadores de velocidad, puntos y estado de la tabla.

## Pendiente antes de considerar el hito validado

- [ ] Probar en Acer Chromebook real y anotar versión de ChromeOS/Chrome.
- [ ] Probar en HP Chromebook real.
- [ ] Verificar apertura offline mediante doble clic en `index.html`.
- [ ] Revisar errores de consola y estabilidad durante 10 minutos.
- [ ] Medir FPS en calidad baja y ajustar geometría si hace falta.
- [x] Añadida una primera resolución de colisiones horizontales contra dos módulos de ledge y los postes de las barandillas del skatepark. Es una aproximación por volúmenes, no una física completa de obstáculos.\n- [ ] Ampliar colisiones a rampas, bordillos, edificios y geometría irregular; implementar interacción real tabla/obstáculo.
- [x] Los trucos 1/2/3 ahora solo se pueden iniciar en el aire; la puntuación se concede al aterrizar, no al pulsar la tecla.\n- [x] Añadida animación inicial de rotación/inclinación de la tabla para kickflip, shove-it y heelflip.\n- [ ] Mejorar la detección de aterrizajes y que los trucos dependan de entradas/rotaciones reales; todavía no hay detección de caídas por aterrizaje incorrecto.\n- [x] Añadida recuperación automática si el jugador cae fuera del escenario (caída por debajo del límite vertical).
- [ ] Añadir animaciones de impulso, salto, trucos, caída y recogida.
- [ ] Añadir menú de pausa funcional, ajustes gráficos y controles configurables.

## Limitaciones conocidas

- El mundo es un escenario de prueba procedural, no una ciudad completa.
- Los trucos son prototipos visuales con puntuación básica, no un sistema avanzado de física.
- Las rampas y barandillas están colocadas en el escenario, pero todavía no tienen detección completa para grinds/slides.
- No hay sonido, música, guardado, IA ni multijugador.
- El prototipo no contiene recursos externos y no necesita Internet para cargar sus archivos.
- No se ha certificado aún su funcionamiento en Chromebook; hace falta probarlo en los dispositivos objetivo.

## Siguiente tarea técnica

Estabilizar el movimiento y construir colisiones básicas para el suelo y los obstáculos, sin romper el funcionamiento offline ni añadir dependencias remotas.
