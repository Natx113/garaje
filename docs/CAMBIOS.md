# Cambios

## 2026-12-10 — Datos oficiales de la Harley
- `src/motos.js`: `datos` y `fuente` de la Harley, año 2025, desde el PDF oficial (copia en `docs/ficha-harley.md`, revisada contra el PDF).
- Verificado: `npm run lint` y `npm run build` pasan; en el navegador se vio la pieza Motor.

## 2026-12-10 — Segunda moto: Harley Road King
- `src/motos.js`: cada moto trae su archivo, cómo saber cuál es su frente y, si sus piezas no tienen nombre, los 6 puntos marcados a mano (`puntos`). Lista: Kawasaki y Harley (ya no hay repetidas).
- `src/Moto.jsx`: carga el archivo de cada moto; en la Harley elige el punto más cercano al tocar (sus piezas están agrupadas por material, así que no brillan al elegirlas). La Harley se gira media vuelta.
- `src/App.jsx`: si una pieza no tiene datos lo dice, y la fuente solo sale si existe.
- La Harley todavía no tiene datos oficiales.
- Verificado: `npm run lint` y `npm run build` pasan; en el navegador se probó el cambio entre motos y los puntos Motor, Faro y Escape.

## 2026-12-10 — Compresión del modelo Harley Road King
- Comprimido `modelos/harley-davidson_flhrxs_road_king_special.glb` en `web/public/modelos/harley_road_king.opt.glb` con `@gltf-transform/cli@4.5.1` (`--join false --flatten false --instance false --palette false --simplify true --texture-size 2048 --texture-compress webp --compress meshopt`), conservando nombres de nodos y materiales y sin modificar el original.
- Tamaño: de 13.83 MB (13,827,060 bytes) a 2.94 MB (2,941,724 bytes).

## 2026-12-10 — Cambio de moto apagando las luces
- Se quitó la animación de rodar (`src/Rodar.jsx` borrado) y se reemplazó por apagado y reencendido de luces al elegir otra moto (ritmo: apaga 0.25 s, a oscuras mínimo 0.25 s esperando a que la moto nueva esté lista, y enciende con un solo titubeo en 0.5 s).
- `src/encendido.js`: nuevos `apagar()`, `reencender()` y tiempos exportados para que `niveles()` controle focos y ambiente al cambiar de moto, sin tocar el encendido del inicio.
- `src/App.jsx`: `cambiarMoto()` ahora coordina las fases (`apagando`, `oscuro`, `reencendiendo`), cambia moto y textos a oscuras y espera un cuadro con la moto lista antes de volver a encender; bloquea selector y arrastre mientras cambia; con `SIN_MOVIMIENTO` cambia de golpe sin parpadeo.
- `src/Moto.jsx`: quitado `Rodar`, las props `onSalio`/`onLlego` y los ejes de las ruedas; agregado aviso `onLista(indice)` cuando la moto ya está montada.
- `src/Camara.jsx` y `src/Sombras.jsx`: la cámara vuelve directo a la vista inicial cuando cambia la moto (a oscuras) y las sombras solo se recalculan al inicio o cuando llega una moto nueva.
- Verificado con `npm run lint` y `npm run build` en `web/` (ambos pasan sin errores).

## 2026-12-10 — Modo ligero automático
- Opción 1 elegida. Medido con la cámara quieta (antes los números variaban según hacia dónde miraba). Por cuadro, de ~31 ms: 3 luces de pared ~7 ms, reflejo de la plataforma ~4 ms, sombras ~3–5 ms, relieve del piso ~2 ms; haz y polvo casi nada (se quedan).
- Modo ligero: quedan solo la luz de la pared del fondo (`Taller.jsx`), la tapa de la plataforma sin reflejo y el piso sin relieve (`Plataforma.jsx`).
- `src/Preparar.jsx`: detrás de la pantalla negra mide 3 cuadros (espera a la tarjeta con `readPixels`); si el de en medio pasa de 20 ms, activa el ligero y prepara otra vez. Así no hay tirón a media visita.
- `src/App.jsx`: estado `ligero`. Si ya está en la nitidez más baja y sigue lenta, también lo activa. `?ligero=1` lo fuerza y `?ligero=0` lo prohíbe (para comparar).
- Resultado (misma vista): completo ~35 ms (25 cuadros/s), ligero ~16 ms (36 cuadros/s). En la ventana de prueba se activó solo. Lo que más se nota: la plataforma ya no refleja la moto.

## 2026-12-10 — Rendimiento: entrada y fluidez
- Opción A elegida: primero barra de carga, luego "Bienvenido" con todo listo.
- Nuevo `src/Preparar.jsx`: con la moto cargada arma los shaders (`compileAsync`) y dibuja un cuadro de prueba detrás de la pantalla negra; al prender reinicia el reloj para que la cámara no brinque.
- `src/App.jsx`: `frameloop="never"` hasta quitar la pantalla negra (estados `preparada` y `encendida`); el giro automático empieza al prender.
- `src/Entrada.jsx`: la bienvenida empieza cuando la escena está lista; "Saltar" durante la carga entra directo. Barra con `role="progressbar"` (llega a 90 % con la descarga).
- `index.html`: la barra sale antes de que llegue el código.
- Nuevo `src/Sombras.jsx`: las sombras solo se recalculan al rodar o cambiar de moto.
- Nitidez por escalones (0.6 a 1.5), empieza según el tamaño de pantalla (máx. ~1.6 millones de pixeles) y se fija tras 3 cambios.
- `.claude/launch.json`: "web-final" abre la versión construida (`vite preview`, puerto 4174).
- Medido en el navegador de la app (549×949): bienvenida de 15–23 a 31–50 cuadros/s; garaje encendido de ~24 a ~30. Lo que queda es la tarjeta de video: el dibujo principal ~16–31 ms (moto y focos lo más caro); el procesador usa ~5 ms.

## 2026-12-10 — iPhone y accesibilidad
- Corte abajo en iPhone: `main` ahora mide `100dvh` y es `position: relative`, así la escena y los textos usan la misma caja. `body` ya no se desliza.
- `index.html`: `viewport-fit=cover` y `theme-color`. `src/index.css`: márgenes con `env(safe-area-inset-*)` y crédito encima de la sombra.
- Accesibilidad: borde de teclado oscuro en botones blancos; sin giro automático con "menos movimiento"; el foco pasa a "Volver" o "Ver detalles"; la zona `aria-live` de los datos siempre existe.
- Probado en tamaño celular en el navegador (lint y build pasan). Subido (commit `ba6fa2f`); Edgar confirmó en su iPhone que ya se ve bien.

## 2026-12-10 — Selector de motos (paso 9d)
- Opción A elegida: botones con nombre abajo, como la maqueta.
- `src/motos.js`: la Kawasaki está en una constante y se repite 3 veces en `MOTOS`; nuevo campo `corto` (texto del botón).
- Nuevo `src/Rodar.jsx`: espera 1.2 s, la moto sale hacia adelante (1.3 s) y entra por atrás (1.3 s).
- `src/Moto.jsx`: usa `Rodar` y crea un eje en cada rueda para que giren.
- `src/App.jsx`: estados `indice`, `elegida` y `cambiando`. Durante el cambio se esconde la ficha y no se puede arrastrar. Con "menos movimiento" cambia de golpe.
- `src/Camara.jsx`: regresa a la vista inicial al cambiar de moto.

## 2026-12-10 — Vista en celular y ventanas medianas (paso 9d)
- Nuevo `src/Encuadre.jsx`: corre la imagen para que el texto no tape la moto (a los lados en computadora, arriba o abajo en celular).
- `src/medidas.js`: `alejar()` (la cámara se aleja en pantallas angostas) y `esCelular()` (760 px o menos). `maxDistance` de la cámara subió de 6 a 9.
- `src/index.css`: en celular la ficha va arriba y cada valor de las piezas cabe en una línea.

## 2026-12-10 — Entrada con encendido de luces (paso 9c)
- Opción A elegida: igual que la maqueta, con las luces controladas dentro de la escena 3D.
- Nuevo `src/encendido.js`: guarda cuándo empezó el encendido; `niveles()` da `focos` (con titubeo) y `ambiente` (de 0 a 1). Saltar adelanta 2.2 s; con "menos movimiento" todo queda encendido de inmediato.
- Nuevo `src/Entrada.jsx`: pantalla negra, "Bienvenido al garaje" (3 s), barra de carga con `useProgress`, mensaje si falla la carga y botón Saltar. El menú sale 2.4 s después de empezar a encender (al saltar, de inmediato).
- `src/Luces.jsx`: focos, haz, polvo, luces de relleno y reflejos (`scene.environmentIntensity`) empiezan en 0 y suben en `useFrame`. `src/Taller.jsx`: igual con las 3 luces de pared.
- `src/App.jsx`: el menú va dentro de `#interfaz` (aparece al terminar la entrada); se quitó `Loader` de drei; Esc no hace nada durante la entrada.
- `src/index.css`: estilos de `#interfaz`, `#entrada`, `#carga`, `#error`, `#saltar` y animación `bienvenida`, con versión sin movimiento.

## 2026-12-10 — Datos de las piezas (paso 9b)
- Datos sacados de la ficha oficial de la Ninja ZX-6R 2027 (Kawasaki Australia). El modelo 3D no dice su año, por eso el panel dice "Datos oficiales: Ninja ZX-6R 2027" con enlace.
- Opción B elegida: 6 piezas. El escape muestra la transmisión (la ficha no trae datos del escape) con una nota que lo aclara; el faro solo "LED". Tanque y asiento usan datos que sí trae la ficha (peso, distancia entre ejes, altura sobre el piso).
- `src/motos.js`: nuevos `fuente`, `notas` y `datos` (por nombre de pieza). `src/zonas.js` y `src/Moto.jsx`: se quitó `campos` (ya no se usa).
- `src/App.jsx`: modo "detalle". "Ver detalles" esconde la ficha, para la moto y muestra los números ("Toca un número"). Al tocar uno salen los datos a la derecha sin caja. Volver o Esc: de una pieza a los números, y de los números al inicio. Tocar la moto también entra a detalle.
- `src/index.css`: `#ayuda`, `#sombra`, `#datos` y animación `entrar` (de la maqueta), con versión para celular. La sombra va encima de los números para que no tapen el texto.
- Falta: los círculos de color de la maqueta (cambiar pintura) no se hicieron.

## 2026-12-10 — Textos de la pantalla principal (paso 9a)
- Decisión: las motos ya no son de Edgar; serán modelos 3D de internet. Por ahora solo la Kawasaki (se puede repetir).
- Nuevo `src/motos.js`: lista de motos (marca, nombre, línea chica y crédito). Sin años ni datos inventados.
- `src/App.jsx`: barra de arriba ("El Garaje" y "01 / 01") y ficha a la izquierda (marca, nombre grande, "Modelo 3D de valvetin", botón "Ver detalles" que aún no hace nada). La ficha se esconde al ver una pieza. El crédito sale de `motos.js`.
- Letra Archivo guardada en el proyecto con `@fontsource-variable/archivo` (`wdth.css`, importada en `src/main.jsx`). Familia: `'Archivo Variable'`.
- `src/index.css`: estilos `.titulo`, `.chico`, `.arriba`, `.ficha`, `.boton.principal` (de la maqueta). Se quitó el estilo viejo de `h1`.

## 2026-12-10 — Taller y optimización (paso 8)
- Nuevos `src/Taller.jsx` (8 paredes en octágono, esconde la que tapa la cámara, 3 luces cálidas), `src/Decorados.jsx` (tablero, estantes, llantas, gabinete) y `src/Piezas.jsx` (`Caja`, `Cilindro`, `Aro` y `Fusionar`, que une piezas por material al cargar).
- Nuevo `src/materiales.js` (8 materiales compartidos, todos Standard). `src/texturas.js`: metal cepillado y lámina perforada.
- `src/medidas.js`: `CAPA_ESCENARIO`. El taller va en la capa 1; la cámara la ve y el reflejo no.
- `src/App.jsx`: nitidez automática con `PerformanceMonitor` de drei. `src/Plataforma.jsx`: reflejo a 512.
- Moto: `public/modelos/kawasaki_ninja_zx-6r.opt.glb` hecho con `npx @gltf-transform/cli@4 optimize ... --join false --flatten false --instance false --palette false --simplify true --texture-size 2048 --texture-compress webp --compress meshopt`. 25.6 → 3.1 MB; texturas en video ~1.4 GB → ~246 MB. No une piezas ni cambia nombres (los rombos siguen funcionando).
- Quitada la copia del original de `public/` (sigue en `modelos/`). Build publicado: 29 → 4.3 MB.
- Medición: el costo por cuadro no bajó con el modelo optimizado; es la tarjeta de video pintando pixeles. Al medir, comparar siempre dentro de la misma carga (entre cargas varía 44–64 ms).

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
