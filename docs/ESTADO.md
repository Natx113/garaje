# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Opus) · **Plan y diseño:** [CONTEXTO.md](CONTEXTO.md)

**Tarea actual:** paso 9 (interfaz) en React, paso a paso. Claude edita y explica plan y cambios.

**Hecho:** pasos 1 a 8, 9a, 9b y 9c (commit `74988c3`): entrada con pantalla negra, "Bienvenido al garaje", barra de carga, botón Saltar, luces que se encienden con titubeo y menú que aparece al final. Probado en navegador (escritorio): entrada completa y Saltar funcionan, sin errores en consola. Lint y build pasan (no hay pruebas). Las motos son modelos de internet, no las de Edgar.

**Siguiente paso:** 9d selector y celular, luego 9e publicar.

**Pendientes:**
- Paso 9: skill `impeccable` (o `frontend-design`); al final revisar con `web-design-guidelines`.
- Círculos de color para la pintura (maqueta): falta saber qué materiales son pintura. Dar 3 opciones.
- 9d: en celular "2 discos de 310 mm" ocupa dos líneas; en ventanas de ~800 px la moto tapa la línea chica de la ficha.
- Rendimiento (Intel UHD): ~16–19 cuadros/s en desarrollo; límite es pintar pixeles. JavaScript pesa 1.3 MB. En la entrada hay pausas de hasta 0.35 s mientras carga la moto (detrás del negro; el texto puede dar saltitos).
- Sin probar en un celular real (tampoco la entrada).
- Piso y paredes con textura dibujada (la maqueta usaba fotos de Poly Haven).
- Buscar más motos 3D (solo hay la Kawasaki); optimizarlas con gltf-transform.
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra. RTK sin instalar.
- Sin respuesta: leer `CONTEXTO.md` solo cuando haga falta (cambiar `CLAUDE.md`).
