import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, Loader, OrbitControls } from '@react-three/drei'
import Moto from './Moto.jsx'

function App() {
  return (
    <main>
      <h1>EL GARAJE</h1>

      {/* Canvas crea la escena: el "cuarto" donde vive todo lo 3D */}
      <Canvas camera={{ position: [2.6, 0.8, 2.5], fov: 35 }}>
        {/* Luz suave que llega de todos lados */}
        <ambientLight intensity={0.4} />
        {/* Luz principal, como un foco desde arriba y a la derecha */}
        <directionalLight position={[3, 4, 2]} intensity={2} />

        {/* Paneles de luz que la pintura refleja; sin ellos se ve como plástico */}
        <Environment resolution={256}>
          <Lightformer position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[6, 1.2, 1]} intensity={6} />
          <Lightformer position={[5, 1.5, 2]} rotation-y={-Math.PI / 2} scale={[1, 4, 1]} intensity={4} />
          <Lightformer position={[-5, 1.5, -1]} rotation-y={Math.PI / 2} scale={[1, 4, 1]} intensity={2} />
          <Lightformer position={[0, 1, -5]} scale={[6, 0.4, 1]} intensity={2} />
        </Environment>

        {/* Mientras la moto se descarga, Suspense espera sin romper la página */}
        <Suspense fallback={null}>
          <Moto />
        </Suspense>

        {/* La cámara da vueltas sola y se detiene mientras tú arrastras */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={2}
          enablePan={false} // no deja mover la moto fuera del centro
          minDistance={2} // lo más cerca que puedes acercarte
          maxDistance={6} // lo más lejos
          maxPolarAngle={Math.PI / 2} // no deja pasar por debajo de la moto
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
