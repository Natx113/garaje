# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Opus) · **Plan y diseño:** [CONTEXTO.md](CONTEXTO.md)

**Tarea actual:** optimizar rendimiento. Hechos: entrada A, sombras, nitidez y modo ligero automático. El código ya está en GitHub (commit `0a2f6c7`).

**Hecho:** ver las 2 entradas de hoy en CAMBIOS.md. Lint y build pasan. Probado en "web-final": entrada, Saltar durante la carga, cambio de moto y el ligero se activa solo. Falta que Edgar lo vea en su computadora (comparar con `?ligero=0` y `?ligero=1`).

**Siguiente paso:** paso 4, peso de carga (dividir el JavaScript de 1.3 MB, texturas de la moto, guardado en el navegador), con Sonnet.

**Dos asistentes a la vez:** el otro hizo transiciones suaves (`Entrada.jsx`, `index.css`, `App.jsx`, `Rombos.jsx`). Revisado: no chocan; lint y build pasan, y en el navegador cargan la entrada, "Ver detalles" y los datos del motor sin errores.

**Pendientes:**
- Buscar más motos 3D y optimizarlas con gltf-transform. `Moto.jsx` siempre carga la Kawasaki.
- Círculos de color para la pintura (maqueta): falta saber qué materiales son pintura. Dar 3 opciones.
- Preparar la escena congela ~0.8 s la barra al 90 % (detrás de la pantalla negra).
- Detalles menores de accesibilidad: hover en enlaces, `touch-action`, descripción de la escena 3D, `translate="no"` en marcas.
- Sin probar: cambio de moto en celular, "menos movimiento", borde de teclado y lector de pantalla.
- Piso y paredes con textura dibujada (la maqueta usaba fotos de Poly Haven).
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra. RTK sin instalar.
