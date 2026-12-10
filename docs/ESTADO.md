# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Opus) · **Plan y diseño:** [CONTEXTO.md](CONTEXTO.md)

**Tarea actual:** paso 9 (interfaz) en React, paso a paso. Claude edita y explica plan y cambios.

**Hecho:** pasos 1 a 8, 9a (barra, ficha, letra Archivo) y 9b (commit `24acdf0`): "Ver detalles" muestra los números; cada pieza muestra datos oficiales de la ZX-6R 2027 (Kawasaki Australia), con enlace. Escape = transmisión con nota; faro = LED. Probado en navegador (escritorio y celular emulado). Lint y build pasan (no hay pruebas). Las motos son modelos de internet, no las de Edgar.

**Siguiente paso:** 9c entrada, luego 9d selector y celular, 9e publicar.

**Pendientes:**
- Paso 9: skill `impeccable` (o `frontend-design`); al final revisar con `web-design-guidelines`.
- Círculos de color para la pintura (maqueta): falta saber qué materiales son pintura. Dar 3 opciones.
- 9d: en celular "2 discos de 310 mm" ocupa dos líneas; en ventanas de ~800 px la moto tapa la línea chica de la ficha.
- Rendimiento (Intel UHD): ~27 cuadros/s con nitidez 0.6; límite es pintar pixeles. JavaScript pesa 1.3 MB.
- Sin probar en un celular real. La entrada de la maqueta se trababa; revisar en 9c.
- Piso y paredes con textura dibujada (la maqueta usaba fotos de Poly Haven).
- Buscar más motos 3D (solo hay la Kawasaki); optimizarlas con gltf-transform.
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra. RTK sin instalar.
- Sin respuesta: leer `CONTEXTO.md` solo cuando haga falta (cambiar `CLAUDE.md`).
