# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Opus)
**Para diseño o plan:** [CONTEXTO.md](CONTEXTO.md) (todo lo decidido y el plan de 9 pasos).

**Tarea actual:** desarrollo en React, paso a paso. Claude edita los archivos y explica plan y cambios.

**Hecho:** pasos 1 a 8. Paso 8 (opción C): 8 paredes con herramientas, unidas por material con `Fusionar`, 3 luces cálidas, taller fuera del reflejo. Optimización: nitidez automática (0.6 a 1.5), reflejo a 512, sin barniz en el taller, moto optimizada (`.opt.glb`, 3.1 MB). Lint y build pasan (no hay pruebas). Commit `858dd25`.

**9a hecho:** barra de arriba, ficha de la Kawasaki y letra Archivo. Las motos ahora son modelos de internet, no las de Edgar (ver CONTEXTO). Lint y build pasan.

**9b hecho:** "Ver detalles" muestra los números; cada pieza muestra datos oficiales de la ZX-6R 2027 (Kawasaki Australia) a la derecha. Escape = transmisión con nota; faro = LED. Probado en navegador (escritorio y celular emulado). Lint y build pasan.

**Siguiente paso:** 9c entrada, 9d selector y celular, 9e publicar.

**Pendientes:**
- Paso 9: cargar la skill `impeccable` (o `frontend-design`) para textos, menú y celular; al terminar, revisar con `web-design-guidelines`.
- Círculos de color para cambiar la pintura (están en la maqueta): falta saber qué materiales son pintura en la Kawasaki. Dar 3 opciones.
- En celular "2 discos de 310 mm" se parte en dos líneas; revisar en 9d.
- Rendimiento (Intel UHD, panel del navegador de la app): ~27 cuadros/s con la nitidez en 0.6. El límite es pintar pixeles (CPU 3 ms). Si hace falta más: menos luces de relleno o sombras más simples (dar 3 opciones). El JavaScript pesa 1.3 MB.
- Sin probar en celular (paso 7 ni taller).
- La entrada de la maqueta se traba; revisar de nuevo ahora que la moto pesa 3.1 MB.
- Piso y paredes con textura dibujada; la maqueta usaba fotos de Poly Haven.
- En ventanas angostas (~800 px) la moto tapa la línea chica de la ficha; resolver en 9d.
- Buscar más modelos 3D de motos en internet (solo hay la Kawasaki). Optimizarlos igual con gltf-transform.
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra.
- Preguntado y sin respuesta: leer `CONTEXTO.md` solo cuando haga falta (cambiar `CLAUDE.md`).
- Instalar RTK: sigue sin instalar.
