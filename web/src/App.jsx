import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader, OrbitControls } from '@react-three/drei'
import Luces from './Luces.jsx'
import Moto from './Moto.jsx'
import Plataforma from './Plataforma.jsx'

function App() {
  return (
    <main>
      <h1>EL GARAJE</h1>

      {/* Canvas crea la escena: el "cuarto" donde vive todo lo 3D */}
      <Canvas shadows="percentage" dpr={[1, 1.5]} camera={{ position: [3.4, 1.6, 3.2], fov: 35 }}>
        {/* Fondo casi negro y niebla que esconde la orilla del piso */}
        <color attach="background" args={['#070707']} />
        <fog attach="fog" args={['#070707', 8, 20]} />

        <Luces />
        <Plataforma />

        {/* Mientras la moto se descarga, Suspense espera sin romper la página */}
        <Suspense fallback={null}>
          <Moto />
        </Suspense>

        {/* La cámara da vueltas sola y se detiene mientras tú arrastras */}
        <OrbitControls
          target={[0, 0.7, 0]} // hacia dónde mira la cámara
          autoRotate
          autoRotateSpeed={2}
          enablePan={false} // no deja mover la moto fuera del centro
          minDistance={2} // lo más cerca que puedes acercarte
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
