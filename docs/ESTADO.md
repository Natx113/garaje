# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude Code (Opus) · **Plan y diseño:** [CONTEXTO.md](CONTEXTO.md)

**Tarea actual:** optimizar rendimiento. Pasos 1–3 hechos (medir, entrada A, sombras y nitidez). Sin commit ni publicar.

**Hecho:** ver la entrada de hoy en CAMBIOS.md. Lint y build pasan. Probado en "web-final": entrada, Saltar durante la carga y cambio de moto (la sombra lo sigue). Falta que Edgar lo vea en su computadora.

**Siguiente paso:** Edgar elige entre 3 opciones para bajar más el trabajo de la tarjeta de video (cambian un poco cómo se ve). Después, paso 4: peso de carga (dividir el JavaScript de 1.3 MB, texturas de la moto, guardado en el navegador), con Sonnet.

**Pendientes:**
- Buscar más motos 3D y optimizarlas con gltf-transform. `Moto.jsx` siempre carga la Kawasaki.
- Círculos de color para la pintura (maqueta): falta saber qué materiales son pintura. Dar 3 opciones.
- Preparar la escena congela ~0.8 s la barra al 90 % (detrás de la pantalla negra).
- Detalles menores de accesibilidad: hover en enlaces, `touch-action`, descripción de la escena 3D, `translate="no"` en marcas.
- Sin probar: cambio de moto en celular, "menos movimiento", borde de teclado y lector de pantalla.
- Piso y paredes con textura dibujada (la maqueta usaba fotos de Poly Haven).
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra. RTK sin instalar.
