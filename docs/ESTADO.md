# Estado del proyecto "El Garaje"

**Fecha:** 2026-12-10 · **Asistente:** Claude (Sonnet) · **Plan y diseño:** [CONTEXTO.md](CONTEXTO.md)

**Tarea actual:** segunda moto (Harley Road King) completa, con sus datos oficiales 2025.

**Git:** rama `feat/cambios`; la Harley ya tiene commit, sin push.

**Hecho:** el selector tiene Kawasaki y Harley; la Harley usa puntos marcados a mano en `motos.js`. `npm run lint` y `npm run build` pasan; probado en navegador de computadora.

**Siguiente paso:** seguir [PLAN.md](PLAN.md) (publicar la página).

**Pendientes:**
- Probar el cambio de moto en celular y con "menos movimiento", y comparar rendimiento con `?ligero=0` y `?ligero=1`.
- La Harley se ve muy oscura (es negra): se podría subir su brillo.
- Círculos de color para la pintura (maqueta): falta saber qué materiales son pintura. Dar 3 opciones.
- Preparar la escena congela ~0.8 s la barra al 90 % (detrás de la pantalla negra).
- Detalles menores de accesibilidad: hover en enlaces, `touch-action`, descripción de la escena 3D, `translate="no"` en marcas, borde de teclado y lector de pantalla.
- Piso y paredes con textura dibujada (la maqueta usaba fotos de Poly Haven).
- `web/src/Cubo.jsx` ya no se usa; decidir si se borra. RTK instalado.
