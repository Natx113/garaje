import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader, OrbitControls } from '@react-three/drei'
import Camara from './Camara.jsx'
import Luces from './Luces.jsx'
import { CENTRO, VISTA_INICIAL } from './medidas.js'
import Moto from './Moto.jsx'
import Plataforma from './Plataforma.jsx'
import Rombos from './Rombos.jsx'

function App() {
  const [zonas, setZonas] = useState(null) // piezas encontradas en la moto
  const [activa, setActiva] = useState(null) // número de la pieza elegida, o null
  const zona = zonas?.[activa] ?? null

  // La tecla Esc regresa a ver toda la moto
  useEffect(() => {
    const alPresionar = (evento) => {
      if (evento.key === 'Escape') setActiva(null)
    }
    addEventListener('keydown', alPresionar)
    return () => removeEventListener('keydown', alPresionar)
  }, [])

  return (
    <main>
      <h1>EL GARAJE</h1>

      <button type="button" className="boton" id="volver" hidden={!zona} onClick={() => setActiva(null)}>
        Volver
      </button>

      {/* Canvas crea la escena: el "cuarto" donde vive todo lo 3D */}
      <Canvas shadows="percentage" dpr={[1, 1.5]} camera={{ position: VISTA_INICIAL, fov: 35 }}>
        {/* Fondo casi negro y niebla que esconde la orilla del piso */}
        <color attach="background" args={['#070707']} />
        <fog attach="fog" args={['#070707', 8, 20]} />

        <Luces />
        <Plataforma />

        {/* Mientras la moto se descarga, Suspense espera sin romper la página */}
        <Suspense fallback={null}>
          <Moto activa={activa} onZonas={setZonas} onElegir={setActiva} />
        </Suspense>

        {zonas && <Rombos zonas={zonas} activa={activa} onElegir={setActiva} />}
        <Camara zona={zona} />

        {/* La cámara da vueltas sola y se detiene mientras ves una pieza o arrastras */}
        <OrbitControls
          makeDefault // así Camara.jsx puede moverla
          target={CENTRO} // hacia dónde mira la cámara
          autoRotate={!zona}
          autoRotateSpeed={2}
          enablePan={false} // no deja mover la moto fuera del centro
          minDistance={zona ? 1 : 2} // lo más cerca que puedes acercarte (más cerca al ver una pieza)
          maxDistance={6} // lo más lejos
          maxPolarAngle={Math.PI * 0.49} // no deja pasar por debajo del piso
        />
      </Canvas>

      {/* Barra de carga */}
      <Loader />

      {/* Crédito obligatorio por la licencia del modelo */}
      <footer>
        <a
          href="https://sketchfab.com/3d-models/kawasaki-ninja-zx-6r-4af2b6840b8045a5af5e8df8a85f04fa"
          target="_blank"
          rel="noreferrer"
        >
          "Kawasaki ninja ZX-6R" por valvetin
        </a>
        {' · '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
          CC BY 4.0
        </a>
      </footer>
    </main>
  )
}

export default App
