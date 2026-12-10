# Plan para publicar El Garaje

Sale del veredicto del consejo (llm-council, en Antigravity), revisado contra el código el 2026-12-10.

**Regla:** dos asistentes nunca editan el mismo archivo. Solo uno hace commit a la vez.

## Fase 0 · Guardar lo que hay
- [ ] Commit de la Harley (está sin guardar) — Claude

## Fase 1 · Que se note que es de Edgar
- [ ] Cambiar "Modelo 3D de ..." por un dato corto (`motos.js`; el crédito del pie se queda) — Claude
- [ ] Botón "Hecho por Edgar" con enlaces y qué se construyó (`App.jsx`; 3 opciones de diseño) — Claude. Falta: nombre y enlaces de Edgar

## Fase 2 · Arreglar lo que parece roto
- [ ] Acortar la entrada, hoy 3 s + 2.4 s (`Entrada.jsx`; 3 opciones, cambia un diseño ya aprobado) — Claude
- [ ] Dejar un solo `<h1>` (`Entrada.jsx`) — Claude
- [ ] Iluminar mejor la Harley y dar respuesta visual al elegir sus piezas — Claude
- [ ] Punto "Escape" de la Kawasaki: renombrar o quitar la nota (`motos.js`, `zonas.js`) — Claude
- [ ] Pantalla de respaldo si falla WebGL — Claude

## Fase 3 · Acabados (puede ir en paralelo)
Antigravity solo toca estos archivos:
- [ ] Escribir `web/README.md` propio — Antigravity
- [ ] Descripción y etiquetas para compartir en `web/index.html` — Antigravity (la imagen sale al final)
- [ ] Borrar `web/src/Cubo.jsx` tras confirmar que nadie lo usa — Antigravity

## Fase 4 · Publicar
- [ ] Probar en celular el cambio de moto — Edgar
- [ ] Publicar en internet — Claude guía, Edgar crea o usa su cuenta
- [ ] Imagen de vista previa — Claude

## Fase 5 · Extras (después de publicar)
- [ ] Prueba de 3 colores en la Kawasaki; si se ve mal, selector de luz — Claude
- [ ] Botón "Ver por dentro" — Claude
- [ ] Video de 15 segundos — Edgar graba; Antigravity escribe el guion

## No hacer
Cambiar piezas físicas, tercera moto, rehacer paredes, sonido automático, postal descargable, modo duelo.
