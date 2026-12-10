# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Opus)
**Para diseño o plan:** [CONTEXTO.md](CONTEXTO.md) (todo lo decidido y el plan de 9 pasos).

**Tarea actual:** desarrollo en React, paso a paso. Claude edita los archivos y explica plan y cambios.

**Hecho:** pasos 1 a 7 del plan. Paso 7 (opción B): rombos 1–6 sobre las piezas; al tocar un rombo o la pieza, la cámara viaja a ella, la moto deja de girar y la pieza brilla; "Volver" o Esc regresan. Probado en el navegador (escritorio). Lint y build pasan (no hay pruebas). Commit `6d36977`.

**Siguiente paso:** paso 8, el taller (paredes, herramientas, ambiente). En la maqueta está en `prueba/taller.js`. Sugerido: Opus con pensamiento medio.

**Pendientes:**
- Paso 7 sin probar en tamaño celular.
- Datos grandes a la derecha y botón "Ver detalles": van en el paso 9. Datos reales de cada pieza: no inventarlos.
- Paso 9: cargar la skill `impeccable` (o `frontend-design`) para textos, menú y celular; al terminar, revisar con `web-design-guidelines`.
- No se ha medido si va fluido (el reflejo dibuja la escena dos veces). El JavaScript pesa 1.3 MB.
- El piso usa textura dibujada; la maqueta usa una foto de Poly Haven.
- **La entrada de la maqueta se traba.** Arreglarlo en el proyecto real. Causa sin medir; sospecha: modelo de 25 MB, texturas y materiales preparándose durante la animación.
- Modelos 3D de sus 3 motos (por ahora solo la Kawasaki de muestra).
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra.
- Preguntado y sin respuesta: leer `CONTEXTO.md` solo cuando haga falta (cambiar `CLAUDE.md`).
- Instalar RTK: sigue sin instalar.
