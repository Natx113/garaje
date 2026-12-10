# Plan para publicar El Garaje

Sale del veredicto del consejo (llm-council, en Antigravity), revisado contra el código el 2026-12-10.

**Regla:** dos asistentes nunca editan el mismo archivo. Solo uno hace commit a la vez.

## Fase 0 · Guardar lo que hay
- [x] Commit de la Harley — Claude

## Fase 1 · Que se note que es de Edgar
- [x] Cambiar "Modelo 3D de ..." por un dato corto (`motos.js`; el crédito del pie se queda) — Claude
- [x] Botón "Hecho por Edgar" con GitHub y WhatsApp (opción A, `Firma.jsx`) — Claude

## Fase 2 · Arreglar lo que parece roto
- [x] Acortar la entrada, hoy 3 s + 2.4 s (`Entrada.jsx`; 3 opciones, cambia un diseño ya aprobado) — Claude
- [x] Dejar un solo `<h1>` (`Entrada.jsx`) — Claude
- [x] Iluminar mejor la Harley (contraluz) — Claude
- [x] Dar respuesta visual al elegir las piezas de la Harley — Claude
- [x] Quitar el punto "Escape" de la Kawasaki; caja y cadena pasan a Motor (`motos.js`, `Moto.jsx`) — Claude
- [x] Pantalla de respaldo si falla WebGL, con contacto (`SinTresD.jsx`) — Claude
- [x] Si una moto no se descarga, regresa a la anterior y muestra un aviso (`Atrapa.jsx`) — Claude

## Fase 3 · Acabados (puede ir en paralelo)
Antigravity solo toca estos archivos:
- [x] Escribir `web/README.md` propio — Antigravity
- [x] Descripción y etiquetas para compartir en `web/index.html` — Antigravity (la imagen sale al final)
- [x] Borrar `web/src/Cubo.jsx` tras confirmar que nadie lo usa — Antigravity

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
