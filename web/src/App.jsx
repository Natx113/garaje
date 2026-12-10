import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader, OrbitControls, PerformanceMonitor } from '@react-three/drei'
import Camara from './Camara.jsx'
import Luces from './Luces.jsx'
import { CAPA_ESCENARIO, CENTRO, VISTA_INICIAL } from './medidas.js'
import Moto from './Moto.jsx'
import { MOTOS } from './motos.js'
import Plataforma from './Plataforma.jsx'
import Rombos from './Rombos.jsx'
import Taller from './Taller.jsx'

// 1 → "01"
const dosCifras = (numero) => String(numero).padStart(2, '0')

function App() {
  const indice = 0 // moto que se ve (en el paso 9d lo cambiará el selector)
  const moto = MOTOS[indice]
  const [zonas, setZonas] = useState(null) // piezas encontradas en la moto
  const [activa, setActiva] = useState(null) // número de la pieza elegida, o null
  const zona = zonas?.[activa] ?? null
  const [nitidez, setNitidez] = useState(1.5) // pixeles por cada pixel de pantalla (de 0.6 a 1.5)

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
      {/* Arriba: nombre del sitio a la izquierda, número de moto a la derecha */}
      <header className="arriba">
        <p className="chico claro">El Garaje</p>
        <p className="chico" aria-label={`Moto ${indice + 1} de ${MOTOS.length}`}>
          {dosCifras(indice + 1)} / {dosCifras(MOTOS.length)}
        </p>
      </header>

      {/* Ficha de la moto, a la izquierda. Se esconde al ver una pieza. */}
      <section className="ficha" hidden={!!zona}>
        <p className="chico">{moto.marca}</p>
        <h1 className="titulo">{moto.nombre}</h1>
        <p className="chico">{moto.linea}</p>
        {/* En el paso 9b este botón mostrará los datos de las piezas */}
        <button type="button" className="boton principal">
          Ver detalles
        </button>
      </section>

      <button type="button" className="boton" id="volver" hidden={!zona} onClick={() => setActiva(null)}>
        Volver
      </button>

      {/* Canvas crea la escena: el "cuarto" donde vive todo lo 3D */}
      <Canvas
        shadows="percentage"
        dpr={Math.min(devicePixelRatio, nitidez)} // nunca más nítido que la pantalla
        camera={{ position: VISTA_INICIAL, fov: 35 }}
        // La cámara también ve la capa del escenario (el taller); el reflejo no
        onCreated={(estado) => {
          estado.camera.layers.enable(CAPA_ESCENARIO)
        }}
      >
        {/* Fondo casi negro y niebla que esconde la orilla del piso */}
        <color attach="background" args={['#070707']} />
        <fog attach="fog" args={['#070707', 8, 20]} />

        {/* Nitidez que se ajusta sola: si la computadora no alcanza, dibuja menos pixeles.
            "factor" va de 0 (va lenta) a 1 (va sobrada). Si sube y baja mucho, se queda en lo más bajo. */}
        <PerformanceMonitor
          onChange={({ factor }) => setNitidez(Math.round((0.6 + 0.9 * factor) * 10) / 10)}
          onFallback={() => setNitidez(0.6)}
        />

        <Luces />
        <Plataforma />
        <Taller />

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
        <a href={moto.credito.enlace} target="_blank" rel="noreferrer">
          {moto.credito.texto}
        </a>
        {' · '}
        <a href={moto.credito.enlaceLicencia} target="_blank" rel="noreferrer">
          {moto.credito.licencia}
        </a>
      </footer>
    </main>
  )
}

export default App
