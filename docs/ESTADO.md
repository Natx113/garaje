# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Sonnet) · **Plan y diseño:** [CONTEXTO.md](CONTEXTO.md)

**Tarea actual:** paso 9 (interfaz) en React, paso a paso. Claude edita y explica plan y cambios.

**Hecho:** pasos 1 a 8 y 9a a 9d. 9d: vista en celular y ~800 px (commit `588721b`) y selector con 3 botones, la moto sale rodando y entra otra (commit `6ae2b48`). 9e: publicada en https://garaje-jet.vercel.app/ (repositorio público `Natx113/garaje`, rama `master`). Revisada en computadora y en tamaño celular, sin errores en consola. Lint y build pasan (no hay pruebas). Las motos son modelos de internet; la Kawasaki va repetida 3 veces.

**Siguiente paso:** revisar con `web-design-guidelines` y probar en un celular real.

**Pendientes:**
- Paso 9: al final revisar con `web-design-guidelines`.
- Círculos de color para la pintura (maqueta): falta saber qué materiales son pintura. Dar 3 opciones.
- Sin probar en un celular real. Tampoco se probó el cambio de moto en tamaño celular ni con "menos movimiento".
- Buscar más motos 3D y optimizarlas con gltf-transform. `Moto.jsx` siempre carga la Kawasaki: habrá que darle el archivo de cada moto.
- Rendimiento (Intel UHD): ~16–19 cuadros/s en desarrollo. JavaScript pesa 1.3 MB. Pausas de hasta 0.35 s en la entrada.
- Piso y paredes con textura dibujada (la maqueta usaba fotos de Poly Haven).
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra. RTK sin instalar.
- Sin respuesta: leer `CONTEXTO.md` solo cuando haga falta (cambiar `CLAUDE.md`).
