# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code
**Para diseño o plan:** [CONTEXTO.md](CONTEXTO.md) (todo lo decidido y el plan de 9 pasos).

**Tarea actual:** desarrollo en React, paso a paso. Claude edita los archivos y explica plan y cambios.

**Hecho:** pasos 1 a 5 del plan. En `web/` la Kawasaki carga (`src/Moto.jsx`), tiene reflejos y se gira con el mouse (`src/App.jsx`). Lint y build pasan.

**Siguiente paso:** paso 6, plataforma e iluminación como en la maqueta (sugerido: Sonnet con pensamiento alto).

**Pendientes:**
- **La entrada de la maqueta se traba.** Arreglarlo en el proyecto real. Causa sin medir; sospecha: modelo de 25 MB, texturas y materiales preparándose durante la animación.
- Modelos 3D de sus 3 motos (por ahora solo la Kawasaki de muestra).
- Datos reales de cada pieza (salen como "—"). No inventarlos.
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra.
- Preguntado y sin respuesta: leer `CONTEXTO.md` solo cuando haga falta (cambiar `CLAUDE.md`).
- Instalar RTK: sigue sin instalar.
- No hay ningún commit en git todavía.
