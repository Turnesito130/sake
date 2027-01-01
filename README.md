# SAKE — Skate Open World

SAKE es un videojuego 3D de skate en mundo abierto, centrado en explorar, patinar, hacer trucos y moverse libremente por la ciudad.

## Probar el prototipo

1. Abre **[index.html](index.html)** en Chrome/Chromium.
2. Pulsa **ENTRAR AL MUNDO**.
3. Usa WASD para moverte y el ratón para orientar la cámara.

También puedes descargar el repositorio completo desde **[Code → Download ZIP](https://github.com/Turnesito130/sake/archive/refs/heads/main.zip)**, descomprimirlo y abrir `index.html`.

## Controles actuales

- **WASD:** acelerar y girar / caminar si estás a pie.
- **Ratón:** orientar la cámara.
- **Espacio:** ollie (salto).
- **Shift:** impulso.
- **E:** bajarte de la tabla; si estás cerca, volver a subir.
- **R:** recuperar/invocar la tabla cuando estás a pie.
- **1 / 2 / 3:** kickflip, pop shove-it y heelflip (prototipo).
- **C:** mantener manual; equilibrar con A/D.
- **G:** intentar entrar en grind al saltar cerca de uno de los dos raíles de prueba.
- **Esc:** pausa.

## Estado real del proyecto

<badge>Prototipo inicial</badge> Ya existe una escena WebGL 3D generada por código, con una primera pasada de iluminación, entorno urbano procedural, skater articulado de baja fidelidad, tabla detallada, cámara en tercera persona, movimiento básico, salto, trucos iniciales con puntuación, manuals/grinds experimentales y ciclo de bajarse/recoger/invocar la tabla.

Todavía **no** es un mundo abierto terminado. Las físicas de trucos, colisiones complejas, animaciones, guardado, audio y multijugador están pendientes. La apertura directa desde archivo y el rendimiento deben probarse en los Chromebook objetivo.

Consulta **[docs/INSTRUCCIONES_DEL_JUEGO.md](docs/INSTRUCCIONES_DEL_JUEGO.md)** y **[docs/ESTADO_DEL_PROTOTIPO.md](docs/ESTADO_DEL_PROTOTIPO.md)** antes de continuar.

## Prioridades

1. Probar y estabilizar el prototipo en Chromebook.
2. Mejorar físicas, colisiones y trucos reales.
3. Pulir personaje articulado, tabla, cámara, iluminación y parque.
4. Ampliar el mundo.
5. Implementar LAN y, después, multijugador por Internet.

El modo individual offline es prioritario. No se anunciará ninguna función como terminada sin probarla.
