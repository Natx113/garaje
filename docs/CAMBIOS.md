# Cambios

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
