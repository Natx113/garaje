# Contexto completo de "El Garaje"

Para que un chat nuevo siga el hilo. Escrito el 2026-12-10.

## La idea
Página web personal para el portafolio de Edgar: un garaje 3D premium de motos, inspirado en el Armor Hall de Halo Infinite. Ver cada moto sobre una plataforma, girarla, elegir entre ellas, tocar una pieza para que la cámara viaje a ella (estilo GTA o juegos de carreras), ver sus datos y cambiar colores o piezas. Debe impresionar a amigos, reclutadores y clientes. Referencia que le gustó: https://sorteoselect.netlify.app/ (oscuro, movimiento premium).

## Cómo trabajar con Edgar (lo pidió así)
- Español y palabras sencillas; es principiante en 3D y nunca ha usado Blender. Sabe React (proyecto anterior: Alitas Salamanca).
- **Mostrar siempre 3 opciones** en decisiones de diseño, dibujadas, con una recomendación.
- Paso a paso, para dominar cada parte del código. No construir el proyecto real "a ciegas".
- No suponer ni inventar nada. No darle la razón si no la tiene.
- Quiere aprender: tecnologías, límites y cómo mejorar.
- Prioridad computadora, sin perder la experiencia en celular. Sin fecha límite. Poco presupuesto.

## Las motos
**Cambio (2026-12-10):** ya no serán las motos de Edgar (es muy difícil encontrarlas en 3D). Serán los modelos que se encuentren en internet. Por ahora solo hay una Kawasaki Ninja ZX-6R; si hace falta, se repite el modelo. La lista vive en `web/src/motos.js`. No inventar años ni datos: si el modelo no los trae, no se ponen.

Antes eran estas (ya no se usan): Bajaj Pulsar N250 2025 ("Mía"), Italika FT 200 2024 ("La tuve"), Suzuki Gixxer SF 250 2026 ("De mi hermano").

## Diseño aprobado
- **Entrada:** negro → "BIENVENIDO AL GARAJE" aparece desde un desenfoque y se desvanece → las **dos luces encienden a la vez** (con un titubeo) → se ilumina el taller → aparece el menú. Botón "Saltar".
- **Principal:** "EL GARAJE" arriba a la izquierda, "01 / 03" arriba a la derecha; marca, nombre grande, año y botón "Ver detalles" a la izquierda; moto al centro girando sola 360°; selector abajo.
- **Estilo:** casi negro y blanco (#f5f5f3), letra Archivo expandida, botones con dos esquinas cortadas. Sin bordes ni líneas de tacómetro ("a veces menos es más"). Premium, no minimalista.
- **Ambiente:** mezcla de hangar militar y taller mecánico; realista, oscuro, limpio y elegante, nada futurista. Materiales premium, mucho detalle, "nada que se vea plastioso".
- **Luces:** solo se ve el haz sobre la moto, **no se ven los focos**.
- **Detalles:** rombos numerados sobre la moto (el activo en blanco) que al entrar saltan en orden 1→6. Al tocar uno, la cámara viaja y salen datos grandes **sin caja** a la derecha, con círculos de color.
- **Cambio de moto:** una sale rodando y entra la otra (la eligió sobre apagar luces).
- **Celular:** moto arriba, datos abajo en lista.

## La maqueta (es solo para decidir el diseño)
| Archivo | Qué es |
|---|---|
| `prueba/maqueta.html` | Interfaz, cámara, animaciones |
| `prueba/taller.js` | Piso, plataforma, paredes, herramientas, luces, polvo, reflejo |
| `prueba/servidor.mjs` | Servidor local |
| `prueba/index.html` | Primer experimento 3D (viejo) |
| `modelos/kawasaki_ninja_zx-6r.glb` | Moto de muestra, 25.6 MB |

Para verla, desde la carpeta `garaje`:

```powershell
node prueba/servidor.mjs
```

y abrir http://localhost:5180/prueba/maqueta.html (en `.claude/launch.json` se llama "prueba").

Usa Three.js 0.180.0 desde CDN. Texturas de Poly Haven (CC0) cargadas por internet: `concrete_floor_02` y `metal_plate`.

**Créditos obligatorios:** "Kawasaki ninja ZX-6R" por valvetin, CC BY 4.0, https://sketchfab.com/3d-models/kawasaki-ninja-zx-6r-4af2b6840b8045a5af5e8df8a85f04fa

## Cosas aprendidas (para el proyecto real)
- El modelo traía todos los materiales como transparentes y las piezas se atravesaban: solo cristales y calcomanías deben serlo.
- Sin un entorno que reflejar, la pintura se ve como plástico.
- Las piezas se identifican por el nombre del nodo padre (`Tank`, `Seat`, `Exhaust`...); el motor, por el material `Engine`.
- El cambio de color actual solo tiñe la textura verde; para colores limpios hay que preparar el modelo.
- Velocidad: unir geometrías del mismo material, pocas luces, sombras cuadro por medio, reflejo solo de la moto (capa 0; escenario en capa 1) y nitidez que baja sola.
- **React no hace el 3D más rápido** (usa el mismo Three.js). La mejora vendrá de comprimir el modelo (Draco/Meshopt, texturas KTX2), reducir polígonos y alojar las texturas en el proyecto.

## Plan del proyecto real
Vite + React (JavaScript) + Three.js + React Three Fiber + Drei + Tailwind. Sin Firebase por ahora. Instalar librerías solo cuando se necesiten.

1. Crear proyecto (`npm create vite@latest web -- --template react`)
2. Entender carpetas y limpiar
3. Primer cubo: cámara, luz, escena
4. Cargar la moto
5. Girar con el mouse
6. Plataforma e iluminación
7. Clic en piezas y cámara
8. Taller
9. Textos, menú, celular y publicar

## Modelos 3D encontrados
- Gixxer 250 SF, gratis CC BY, calidad básica: https://sketchfab.com/3d-models/suzuki-gixxer-250-sf-4897048424a1451bb631744d69e7ba8c
- Pulsar N160 (info.resthix), muy bueno, no descargable; se redactó un mensaje para pedir precio y adaptación a N250 UG (no se sabe si lo envió): https://sketchfab.com/3d-models/bajaj-pulsar-n160-motorcycle-68d2109cbf0842778aea300a1c0e4485
- Pulsar N250 2021, unos 395 USD en 3dmodels.org (dato visto solo en la búsqueda).
- Italika FT 200: aún no se ha buscado.
- Otra vía: escanear la Pulsar con el celular (RealityScan o Polycam); lo brillante sale mal.
- Consejo dado: cambiar color es barato, cambiar piezas es caro; empezar con una sola moto excelente.

## RTK
Edgar quería probar https://github.com/rtk-ai/rtk. Windows: `winget install rtk-ai.rtk`; `rtk init -g` cambia la configuración global de Claude Code; se quita con `rtk init -g --uninstall`.
