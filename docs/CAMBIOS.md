# Cambios

## 2026-12-10 — Clic en piezas y viaje de cámara (paso 7)
- Nuevo `src/zonas.js`: las 6 piezas de la maqueta (`ZONAS`) y `SIN_MOVIMIENTO` (preferencia de menos movimiento).
- `src/Moto.jsx`: encuentra las mallas de cada pieza, calcula centro y ángulo de cámara, detecta el clic (si arrastras no cuenta) y hace brillar la pieza elegida.
- Nuevo `src/Rombos.jsx`: números con `Html` de drei, siempre del lado que mira la cámara; saltan del 1 al 6 al aparecer.
- Nuevo `src/Camara.jsx`: viaje de 1.5 s alrededor del objetivo (igual que la maqueta); arrastrar lo cancela.
- `src/App.jsx`: estado de la pieza activa, botón "Volver", tecla Esc; `OrbitControls` con `makeDefault`, sin giro automático y con `minDistance` 1 al ver una pieza.
- `src/medidas.js`: ahora también `VISTA_INICIAL` y `CENTRO`. `src/index.css`: estilos de botón y rombos de la maqueta.
- Si otro chat tiene abierto el servidor (puerto 5174), se puede abrir esa dirección en el navegador en vez de iniciar otro.

## 2026-12-10 — Plataforma e iluminación (paso 6)
- Nuevos `src/Plataforma.jsx` (piso, plataforma, reflejo con `MeshReflectorMaterial`) y `src/Luces.jsx` (dos focos con haz y polvo, luces de relleno, paneles de reflejo).
- Nuevos `src/texturas.js` (concreto y metal dibujados) y `src/medidas.js` (`ALTURA` de la plataforma).
- `src/App.jsx`: sombras, fondo, niebla y cámara como en la maqueta. `src/Moto.jsx`: la moto se apoya en la plataforma y hace sombra.
- `src/index.css`: el título quedaba tapado por la escena.
- Si ya hay un servidor de desarrollo abierto, Vite no deja abrir otro de este proyecto.

## 2026-12-10 — Moto 3D en React (pasos 2 a 5)
- Borrado el ejemplo de Vite (`App.css`, `src/assets/`, `public/icons.svg`).
- Instalados `three`, `@react-three/fiber` y `@react-three/drei`.
- Nuevo `src/Moto.jsx`: carga la Kawasaki (`public/modelos/`), corrige materiales transparentes, la escala y centra.
- `src/App.jsx`: escena, luces, reflejos, barra de carga, crédito CC BY y `OrbitControls` con giro automático y límites.
- `.claude/launch.json`: nueva configuración `web` (puerto 5174).
- Aviso del build: el JavaScript pesa 1.28 MB (357 kB comprimido), pendiente de optimizar.

## 2026-12-10 — Proyecto React creado
- Nueva carpeta `web/` (create-vite, plantilla react con ESLint). Aún es el ejemplo de Vite.

## 2026-12-10 — Maqueta completa
- Nueva maqueta navegable (`prueba/maqueta.html` + `prueba/taller.js`).
- Taller, luces sin focos visibles, giro 360°, rombos animados, texturas fotográficas, reflejo y polvo.
- `prueba/servidor.mjs` ahora también sirve archivos `.js`.
