# Estado de desarrollo de SAKE

Última actualización: 2027-01-01.

## Hito 0.3 — primer salto visual
- Se sustituyó el sombreado plano por iluminación direccional con componente ambiental, brillo especular suave, luz de contorno y niebla de distancia.
- Se amplió el escenario procedural con fachadas, ventanas, aceras, farolas, árboles, bancos y marcas viales.
- El skater ahora se dibuja por segmentos articulados: torso, cabeza, brazos, antebrazos, muslos, piernas y calzado, con movimiento procedural básico según velocidad, salto, manual y grind. No es todavía un modelo humano de alta fidelidad ni una captura de movimiento.
- La tabla incorpora deck gráfico, cinta superior, ejes, ruedas y detalles de color.
- Se pulió el menú y el HUD con capas de iluminación, viñeta, contraste y jerarquía visual.
- Todo el arte nuevo se genera mediante geometría WebGL local: no requiere descargas ni conexión.
- Estos cambios visuales están implementados en código, pero no se han validado visualmente en navegador ni medido en Chromebook.

## Ajustes de estabilidad y sensación
- Se cambió la simulación a un paso fijo de 1/120 s con acumulador y límite de tiempo acumulado.
- Se suavizó el seguimiento de cámara para evitar que la cámara copie cada movimiento de forma instantánea.
- Se normalizaron las bases de rotación del modelo para que la iluminación no deforme la dirección de las normales en objetos escalados.
- Se añadió aceleración gravitatoria tangencial aproximada en las dos rampas de prueba. No sustituye una física completa de superficies.

## Hito 0.2 — primeras interacciones de equilibrio
- Se añadieron manuals con C y corrección de equilibrio con A/D; los puntos se conceden al terminar la maniobra.
- Se añadió un primer grind 50-50 en los dos rails del skatepark: saltar cerca del rail y pulsar G; A/D corrige el equilibrio y Space permite salir.
- El HUD ahora explica estos controles y muestra el estado y margen de equilibrio.
- Estas mecánicas son prototipos limitados a la geometría actual; no se han probado en navegador ni Chromebook.

## Hito 0.1 — prototipo WebGL

**Implementado en la rama `chatgpt-physics`:**
- [x] Entrada del juego en `index.html`.
- [x] Renderizado 3D con WebGL nativo; no usa CDN ni descarga librerías.
- [x] Entorno urbano procedural básico y zona de skatepark.
- [x] Personaje y tabla representados en 3D.
- [x] Cámara de seguimiento en tercera persona y control con ratón.
- [x] Movimiento WASD, impulso, salto y recuperación tras caer fuera del escenario.
- [x] Bajarse de la tabla, caminar, recogerla cerca e invocarla con R.
- [x] Trucos iniciales 1/2/3 con animación sencilla y puntuación al aterrizar.
- [x] Colisiones horizontales aproximadas contra algunos ledges y postes.
- [x] Las dos rampas inclinadas principales tienen una primera superficie de rodadura y aceleración gravitatoria inicial a lo largo de la pendiente.
- [x] Indicadores de velocidad, puntos y estado de la tabla.

## Pendiente de implementación
- [x] Primera mejora de control: aceleración progresiva, freno al mantener S y giro ligado a la velocidad. Sigue siendo una física arcade inicial.
- [ ] Colisiones completas con rampas, bordillos, edificios y geometría irregular.
- [x] Primera mecánica de manual con equilibrio lateral (C + A/D), inclinación visible de la tabla y puntuación al terminar; todavía sin animación corporal.
- [x] Primer grind 50-50 en los dos rails de prueba: entrada con G mientras se está en el aire, equilibrio lateral y salida/caída; es una implementación inicial limitada a esos rails.
- [ ] Ampliar grinds/slides a más obstáculos, añadir detección automática y animaciones específicas.
- [ ] Aterrizajes con orientación, equilibrio y penalización por caer mal.
- [x] Simulación física con paso fijo de 120 Hz para reducir variaciones por tasa de refresco.
- [x] Cámara de seguimiento suavizada y normales de iluminación corregidas para objetos escalados.
- [x] Primera animación procedural por segmentos del cuerpo, con oscilación de brazos y piernas según el movimiento; aún necesita un modelo 3D de alta calidad y animaciones más naturales.
- [ ] Menú de pausa real, ajustes gráficos y controles configurables.
- [ ] Sonido, guardado y multijugador LAN; más adelante, multijugador por Internet.
- [x] Primera pasada de ambientación urbana: ventanas, fachadas, aceras, farolas, árboles, bancos y señalización.
- [ ] Ampliar el escenario hasta convertirlo en una ciudad explorable con bloques, plazas y rutas patinables.

## Validación pendiente
- [ ] Ejecutar y probar en navegador de escritorio.
- [ ] Probar en Acer Chromebook real y anotar versión de ChromeOS/Chrome.
- [ ] Probar en HP Chromebook real.
- [ ] Verificar apertura offline mediante doble clic en `index.html`.
- [ ] Revisar errores de consola y estabilidad durante 10 minutos.
- [ ] Medir FPS y ajustar geometría para Chromebook.
- [ ] Confirmar ejecución de GitHub Actions; se añadió una comprobación automática de sintaxis JavaScript y ausencia de referencias CDN, pero todavía no aparece una ejecución asociada.

## Limitaciones conocidas
- El mundo es un escenario de prueba procedural, no una ciudad completa.
- Los trucos son prototipos visuales; no equivalen a una simulación física avanzada.
- La superficie de las rampas es una aproximación matemática limitada a dos zonas; no resuelve todas las caras ni los bordes de las rampas.
- Las colisiones son parciales y no existe todavía interacción real tabla/obstáculo.
- No se ha certificado el funcionamiento en Chromebook ni el modo offline.
- Esta rama contiene cambios aún no fusionados en `main`.

## Siguiente tarea técnica
Siguiente: sustituir el skater procedural por un modelo humanoide articulado de mayor fidelidad, crear animaciones de push/ollie/aterrizaje y construir geometría de skatepark más detallada, manteniendo un presupuesto de rendimiento para Chromebook.


## Hito 0.4 — acabado de superficies y calidad configurable
- El fragment shader añade una variación procedural muy sutil por posición del mundo para romper el aspecto totalmente plano de las superficies, sin imágenes ni recursos externos. No equivale todavía a texturas PBR ni mapas normales.
- Se añade selector de calidad gráfica: Rendimiento, Equilibrado y Alto. Ajusta la resolución interna del canvas para priorizar fluidez o nitidez; no cambia el nivel de detalle geométrico.
- Equilibrado es el valor inicial, pensado como compromiso para equipos modestos. Alto puede reducir FPS en Chromebook; Rendimiento reduce carga de píxeles.
- Pendiente: medir FPS reales y validar el resultado visual en Chromebook.\n
- Se sustituyeron las copas cúbicas de los árboles por volúmenes elipsoidales superpuestos y se añadieron sombras de contacto aproximadas bajo el skater y la tabla para mejorar la lectura visual. Son recursos geométricos estilizados, no sombras dinámicas del motor.


## Hito 0.5 — quarter-pipe curvo
- Se añadió una malla WebGL procedural de 36 segmentos para una transición curva de quarter-pipe, con laterales, coping metálico y marcas de superficie.
- La nueva transición se incorporó a la consulta de altura del suelo y a una aceleración tangencial aproximada para poder patinar sobre ella.
- Es una mejora geométrica real, pero aún no incluye colisiones completas con los bordes, detección avanzada de aterrizajes ni animaciones específicas de coping.
- Validación automática del commit: sintaxis JavaScript y comprobación de entrada offline local correctas. No se ha ejecutado una prueba visual en navegador ni en Chromebook físico.


## Hito 0.6 — rails metálicos redondeados
- Las barras horizontales de los dos rails se sustituyeron por mallas cilíndricas metálicas de 20 segmentos, con silueta redondeada y mejor lectura de los trucos de grind.
- Se mantiene la geometría local generada en WebGL; no se incorporan modelos ni librerías remotas.
- Se verificó la compilación sintáctica del `game.js` actualizado. La comprobación no sustituye una ejecución visual real.


## Hito 0.7 — silueta articulada del skater
- Se sustituyó el personaje construido principalmente con cajas por volúmenes elipsoidales suaves para cabeza, casco, torso, cadera, hombros, codos, rodillas, brazos, piernas y calzado.
- Se añadieron articulaciones visuales separadas y variación de pose para movimiento, manual, grind y salto. La animación sigue siendo procedural y básica; no es captura de movimiento ni un rig esquelético avanzado.
- El personaje lleva casco visible y detalles de contraste en la ropa para mejorar su lectura en cámara de tercera persona.
- Se comprobó que el archivo `game.js` actualizado pasa el análisis sintáctico JavaScript. No se ha hecho todavía una prueba visual dentro de navegador ni una medición de rendimiento en Chromebook.


## Hito 0.8 — primera pasada de ciudad con fachadas y mobiliario
- Se añadieron capas de fachada a los 18 edificios: marcos y paneles de ventana, dinteles, alféizares, puertas, escaparates, marquesinas puntuales, cornisas y bandas verticales.
- Se incorporaron elementos de escala urbana: paso de peatones, señales, jardineras, vegetación, marquesina de autobús, bancos y bolardos.
- Todo se genera con geometría local WebGL y no añade recursos externos.
- El archivo `game.js` pasa el análisis sintáctico JavaScript. Sigue pendiente ejecutar el juego en navegador para revisar solapamientos, composición visual y rendimiento; todavía no hay mediciones en Chromebook.


## Hito 0.9 — materiales procedurales del shader
- Se sustituyó el grano uniforme por variación procedural diferenciada para asfalto y hormigón, usando ruido en varias escalas.
- Se ajustó la respuesta especular para que el cristal tenga reflejo más marcado y las superficies rugosas reflejen menos.
- Se añadió un contraste tonal suave y se mantuvo la niebla de distancia.
- El JavaScript pasa el análisis sintáctico. La compilación GLSL y el aspecto final requieren validación en navegador WebGL; no se ha medido todavía en Chromebook físico.


## Hito 1.0 — iluminación direccional y sombras de contacto
- Se corrigió la asignación de la dirección de luz: el shader declaraba `lightDir`, pero no recibía un valor explícito desde el render.
- Se añadió un tono cálido de luz direccional y se cacheó la ubicación del uniform de color para evitar buscarla en cada fotograma.
- Se añadieron sombras de contacto elípticas bajo el skater y la tabla para mejorar la sensación de apoyo sobre el suelo. Son aproximaciones visuales, no sombras dinámicas proyectadas por shadow mapping.
- JavaScript pasa el análisis sintáctico. La validación CI comprueba sintaxis y entrada local/offline, pero no compila GLSL ni certifica el aspecto visual; falta probar en navegador y medir el rendimiento en Chromebook.


## Hito 1.1 — sistema de sonido procedural offline
- Se añadió un motor Web Audio API que sintetiza efectos en tiempo real; no descarga ni necesita archivos de audio, CDN o conexión.
- Efectos: impulso inicial, rodadura según velocidad, pop de ollie/salida de grind, aterrizaje, trucos, fricción de grind, caída, recoger/dejar/invocar tabla, manual y pausa.
- Ambiente: viento suave y pájaros ocasionales. Se añadió control SONIDO ON/OFF en el HUD.
- El audio se inicializa tras interacción del usuario para respetar las restricciones de autoplay de los navegadores. La calidad sonora es una primera capa procedural, no grabaciones reales; faltan pruebas auditivas y de rendimiento en dispositivos físicos.
- JavaScript pasa el análisis sintáctico; se mantiene todo local para uso offline.


## Hito 1.2 — ciudad y tabla con silueta de skate
- Se amplió el distrito visible con manzanas laterales, fachadas orientadas a la avenida, escaparates, balcones, zócalos, aceras, árboles y farolas.
- Se añadieron marcas viales para reforzar escala y lectura del espacio urbano.
- Se rehízo la tabla con silueta alargada en el sentido de avance, nose/tail afinados, lija superior, gráfica central, ejes transversales y ruedas en su posición habitual. Corrige la orientación visual anterior, que mostraba la tabla demasiado atravesada respecto al desplazamiento.
- La cámara ahora anticipa ligeramente la dirección y velocidad para mostrar mejor la ruta y el movimiento, con seguimiento más suave.
- Todo sigue generado localmente con WebGL, sin dependencias externas. Pendiente comprobar render GLSL, composición y FPS en navegador real y Chromebook.
