# El Garaje

Exhibidor interactivo en 3D para explorar motocicletas desde el navegador. Permite recorrer el taller, girar la cámara 360° alrededor de cada moto, cambiar entre modelos y acercarse a sus piezas principales (motor, tanque, asiento, escape, rueda y faro) para consultar sus datos técnicos oficiales.

La escena ajusta automáticamente la nitidez según el rendimiento del equipo, incluye un modo ligero para computadoras o celulares que van justos y respeta la preferencia del sistema de reducir el movimiento.

## Motos incluidas y créditos

Los modelos 3D provienen de Sketchfab bajo licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) y las especificaciones provienen de las fichas oficiales de cada fabricante:

- **Kawasaki Ninja ZX-6R**
  - Modelo 3D: ["Kawasaki ninja ZX-6R"](https://sketchfab.com/3d-models/kawasaki-ninja-zx-6r-4af2b6840b8045a5af5e8df8a85f04fa) por **valvetin** ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
  - Fuente de datos: [Ficha oficial Ninja ZX-6R 2027](https://kawasaki.com.au/en-au/motorcycle/ninja/supersport/ninja-zx-6r/2027-ninja-zx-6r).
- **Harley-Davidson Road King Special**
  - Modelo 3D: ["Harley-Davidson FLHRXS Road King Special"](https://sketchfab.com/3d-models/harley-davidson-flhrxs-road-king-special-881433de7df245b3bc435360bb5006a9) por **everhard** ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
  - Fuente de datos: [Ficha oficial Road King Special 2025 (PDF)](https://h-dmediakit.com/epapi-get/pdf/bikepages/specs/2025/flhrxs/specifications_flhrxs_us.pdf).

## Tecnologías

- **React 19** y **Vite 8**
- **Three.js**, **React Three Fiber** (`@react-three/fiber`) y **Drei** (`@react-three/drei`)
- Tipografía **Archivo** (`@fontsource-variable/archivo`) y estilos en CSS propio (`src/index.css`)
- **ESLint 10**

## Cómo ejecutarlo en local

Desde esta carpeta (`web`):

```bash
npm install
npm run dev
```

Otros comandos disponibles:

- `npm run lint` — revisa el código con ESLint.
- `npm run build` — genera la versión lista para publicar en `dist/`.
- `npm run preview` — sirve localmente la carpeta `dist/` para probar la compilación.

Para pruebas de rendimiento en el navegador puedes agregar `?ligero=1` a la dirección para forzar el modo ligero, o `?ligero=0` para desactivarlo.

## Estructura principal

- `index.html` — documento base, metadatos y barra de carga inicial antes de que arranque React.
- `public/modelos/` — modelos 3D optimizados (`.opt.glb`).
- `src/App.jsx` — estado principal, interfaz, selector de motos, panel de datos y lienzo 3D (`Canvas`).
- `src/motos.js` — catálogo de motos, fichas técnicas oficiales, fuentes y créditos.
- `src/Moto.jsx`, `src/Piezas.jsx`, `src/Rombos.jsx`, `src/zonas.js` — carga del modelo, detección de piezas y marcadores numerados.
- `src/Taller.jsx`, `src/Plataforma.jsx`, `src/Decorados.jsx`, `src/Luces.jsx`, `src/Sombras.jsx`, `src/materiales.js`, `src/texturas.js` — escenario del garaje, iluminación, sombras y materiales.
- `src/Camara.jsx`, `src/Encuadre.jsx`, `src/medidas.js` — recorridos y encuadre de cámara según la pantalla y la pieza elegida.
- `src/Entrada.jsx`, `src/Preparar.jsx`, `src/encendido.js` — pantalla de bienvenida, preparación de la escena y encendido de luces.
