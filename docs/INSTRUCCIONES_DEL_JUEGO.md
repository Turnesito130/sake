# SAKE — Documento maestro del juego

> Este documento es la especificación principal del proyecto. Cualquier persona o IA que trabaje en el repositorio debe leerlo antes de modificar el juego y mantenerlo actualizado cuando cambien las decisiones.

## 1. Visión

Crear **SAKE**, un videojuego 3D de skate de mundo abierto, inspirado en la libertad de exploración de los sandbox tipo GTA, pero centrado completamente en el skate. No copiar personajes, mapas, marcas, música ni recursos protegidos de otros juegos.

El jugador debe poder recorrer una ciudad amplia, patinar por calles y skateparks, bajarse de la tabla, caminar, recuperar/invocar su skate y hacer trucos variados. El objetivo es que sea divertido jugar solo y, progresivamente, con amigos.

## 2. Plataformas y requisito prioritario

- Plataforma prioritaria: **Acer/HP Chromebook**, ejecutado en Chrome o Chromium.
- Entrega: carpeta del juego que se pueda comprimir en ZIP, descargar, descomprimir y abrir siguiendo instrucciones sencillas.
- El modo individual debe funcionar sin conexión a Internet una vez descargado.
- No exigir Linux, Crostini, terminal, extensiones ni instalaciones de pago.
- Preferir tecnologías web estándar (HTML, CSS, JavaScript y WebGL) y dependencias incluidas localmente.
- No depender de CDNs, APIs de pago ni recursos remotos para que arranque el modo offline.
- Si abrir directamente `index.html` limita alguna función del navegador, ofrecer también un método local sencillo y explicar exactamente qué necesita. Nunca presentar una función online como offline.

## 3. Cámara, mundo y estilo visual

- Juego 3D real, no una página que simule un juego ni una imagen 2D.
- Cámara en tercera persona, detrás y ligeramente por encima del skater, con seguimiento suave.
- Ciudad explorable con calles, aceras, rampas, escaleras, barandillas, bordillos, plazas y skateparks.
- Entorno con sensación de escala, profundidad, iluminación, sombras, materiales y colisiones.
- Diseño visual cuidado y coherente. Priorizar una buena dirección artística y rendimiento estable frente a efectos pesados.
- Incluir ajustes de calidad (baja/media/alta), resolución y distancia de dibujado para Chromebook.
- Cargar el mundo por zonas si el tamaño del mapa afecta al rendimiento.
- No usar modelos, texturas, sonidos o música sin licencia adecuada. Priorizar recursos originales o libres y guardar sus licencias.

## 4. Movimiento y control

Diseñar controles configurables para teclado y ratón; dejar preparada la compatibilidad con mando.

Controles iniciales sugeridos:
- WASD: desplazarse / dirigir la tabla.
- Ratón: orientar cámara.
- Espacio: impulso/salto según el contexto.
- Shift: bombear o ganar velocidad.
- C: agacharse/preparar salto.
- E: subir a la tabla o bajarse.
- R: invocar/recuperar la tabla.
- Teclas de trucos: configurables y explicadas dentro del juego.
- Esc: pausa y ajustes.

El control debe sentirse progresivo: aceleración, frenada, giro, equilibrio, velocidad, aterrizaje y pérdida de velocidad. Evitar movimientos instantáneos o deslizamientos sin física.

## 5. Skate independiente del jugador

Esta característica es esencial:
- El jugador puede **bajarse y dejar la tabla en el suelo**.
- La tabla permanece en el mundo donde se soltó y no desaparece.
- El personaje puede caminar y alejarse de ella.
- El jugador puede volver a acercarse y recogerla.
- Puede **invocar/recuperar la tabla cuando quiera** mediante un botón, con una animación y un límite razonable para evitar abusos o problemas físicos.
- Si la tabla está lejos, la invocación debe devolverla de forma visible y coherente; no teletransportar al personaje.
- La tabla debe tener estado propio (posición, rotación, velocidad y si está montada, suelta o en recuperación).

## 6. Sistema de trucos

Crear un sistema ampliable que combine entrada del jugador, animación y física. No limitarlo a una lista de animaciones automáticas.

Familias de trucos que se deben contemplar:
- Ollie, nollie, fakie y variantes.
- Flips: kickflip, heelflip, double/triple flip y variaciones.
- Shove-it, pop shove-it y 360 shove-it.
- Grabs: indy, melon, mute, nose grab, tail grab y otros.
- Grinds: 50-50, 5-0, nosegrind, smith, feeble, crooked y variantes.
- Slides: boardslide, lipslide, noseslide, tailslide y variantes.
- Manuals y nose manuals.
- Reverts, powerslides, wallrides y transiciones.
- Combinaciones, rotaciones y aterrizajes switch/fakie.

Requisitos:
- Detectar correctamente suelo, bordes, barandillas y superficies patinables.
- Permitir combinar trucos en una misma línea.
- Puntuación por dificultad, variedad, limpieza, altura, rotación y aterrizaje.
- Penalizar caídas y repeticiones excesivas.
- Mostrar nombre del truco, multiplicador y puntuación sin tapar la acción.
- Añadir progresivamente trucos: primero un conjunto pequeño bien hecho y después ampliar. No declarar un truco terminado si solo reproduce una animación sin interacción o detección correcta.

## 7. Multijugador

### Fase A — individual
Debe ser jugable y divertido sin conexión. Es la primera prioridad.

### Fase B — misma Wi-Fi / LAN
- Permitir crear una sala y que amigos se unan desde dispositivos conectados a la misma red Wi-Fi.
- Mostrar código o dirección de sala y lista de jugadores.
- Sincronizar posición, orientación, velocidad, estado de la tabla y acciones/trucos.
- Interpolación de movimiento para evitar saltos y teletransportes.
- Gestionar desconexiones y reconexiones.
- Diseñar la arquitectura para que el servidor valide el estado importante y los clientes no puedan imponer puntuaciones falsas.
- Documentar claramente cómo iniciar la sala en una red local. Una web estática abierta con doble clic no puede descubrir automáticamente otros dispositivos: si se necesita un pequeño servidor local o señalización, incluir una solución realista y explicar sus requisitos.

### Fase C — distintas Wi-Fi / Internet
- Más adelante, permitir que amigos jueguen desde redes diferentes.
- Reutilizar el protocolo y la lógica de sincronización de LAN.
- Añadir servidor de salas/señalización accesible por Internet y alojamiento adecuado.
- No fingir que el multijugador remoto funciona hasta que exista infraestructura desplegada y probado desde redes distintas.
- No exigir cuentas en la primera versión; diseñar identidad/nombres de jugador sencillos y seguros.

## 8. Interfaz y experiencia

- Menú principal: Jugar, Multijugador (cuando esté implementado), Ajustes y Créditos.
- HUD discreto: velocidad, puntuación/combo y estado de la tabla.
- Pausa accesible y controles visibles.
- Tutorial corto e interactivo para aprender a moverse, saltar, hacer trucos, bajarse y recuperar la tabla.
- Guardar ajustes y progreso localmente cuando sea posible.
- Mensajes de error claros; no dejar botones decorativos que aparenten funcionar.

## 9. Arquitectura y calidad técnica

- Separar módulos: motor/escena, mundo, personaje, tabla, física, trucos, cámara, interfaz, audio y red.
- Mantener código legible, modular y comentado donde aporte valor.
- Evitar un único archivo gigante.
- Fijar versiones de dependencias y mantenerlas dentro del ZIP si son necesarias offline.
- Usar físicas estables con paso de simulación fijo y detección de colisiones fiable.
- Gestionar memoria, carga de recursos y rendimiento en equipos modestos.
- No introducir claves secretas, tokens ni credenciales en el repositorio.
- No eliminar funciones existentes sin comprobar su uso.

## 10. Orden de desarrollo obligatorio

1. **Base ejecutable:** estructura limpia, menú, escena WebGL 3D y ZIP offline.
2. **Prototipo de skate:** personaje, tabla, cámara y movimiento divertido.
3. **Bajarse / caminar / recoger / invocar:** completar y probar el ciclo entero.
4. **Parque de pruebas:** rampas, escaleras, bordillos y barandillas con colisiones.
5. **Trucos fundamentales:** ollie, flips, shove-it, manuals y primeros grinds/slides.
6. **Sistema de combos, puntuación, caídas y tutorial.**
7. **Ampliación del mapa y pulido visual/sonoro.**
8. **Multijugador LAN probado con dos dispositivos reales en la misma Wi-Fi.**
9. **Multijugador por Internet probado desde redes distintas.**

No saltar directamente al multijugador o a un mapa enorme si el control básico todavía no es divertido.

## 11. Pruebas y definición de terminado

Cada función se considera terminada solo si:
- Arranca desde la carpeta descomprimida en Chromebook.
- Funciona sin Internet cuando se anuncia como offline.
- No hay errores críticos en la consola.
- Los controles se explican y responden.
- Se prueba con teclado y ratón.
- El rendimiento es razonable en Chromebook y existe modo de calidad baja.
- Las colisiones y físicas se prueban en situaciones reales del juego.
- Las funciones multijugador se prueban con dos dispositivos, no solo simuladas en una pantalla.

Mantener un apartado de pruebas realizadas, dispositivo/navegador, resultado y problemas conocidos. Ser honesto: distinguir **hecho**, **en desarrollo**, **planeado** y **no probado**.

## 12. Instrucciones para cualquier IA o colaborador

Antes de trabajar:
1. Leer este documento completo y el README.
2. Revisar el estado real del repositorio y ejecutar/probar lo existente antes de reescribirlo.
3. Respetar los requisitos de Chromebook, ZIP y modo individual offline.
4. Elegir una tarea pequeña que acerque al siguiente hito y explicar qué archivos va a tocar.
5. Implementar código funcional, no solo maquetas, capturas o promesas.
6. Probar lo implementado y anotar qué se ha probado y qué no.
7. Actualizar este documento y el README si cambia el estado, los controles o la arquitectura.
8. No afirmar que el juego tiene gráficos avanzados, trucos completos o multijugador si no están implementados y verificados.

**Prioridad absoluta:** que exista primero un juego 3D de skate que se pueda descargar, descomprimir y jugar en Chromebook. Después se amplía hasta el mundo abierto y el multijugador.
