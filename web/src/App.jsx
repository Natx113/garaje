import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerformanceMonitor } from '@react-three/drei'
import Camara from './Camara.jsx'
import Encuadre from './Encuadre.jsx'
import Entrada from './Entrada.jsx'
import Luces from './Luces.jsx'
import { alejar, CAPA_ESCENARIO, CENTRO, VISTA_INICIAL } from './medidas.js'
import Moto from './Moto.jsx'
import { MOTOS } from './motos.js'
import Plataforma from './Plataforma.jsx'
import Preparar from './Preparar.jsx'
import Rombos from './Rombos.jsx'
import Sombras from './Sombras.jsx'
import Taller from './Taller.jsx'
import { SIN_MOVIMIENTO } from './zonas.js'

// Dónde empieza la cámara: más lejos en celular, para que la moto quepa a lo ancho
const CAMARA_INICIAL = VISTA_INICIAL.map((n) => n * alejar(innerWidth / innerHeight))

// Nitidez: pixeles dibujados por cada pixel de pantalla. Cambia solo por escalones,
// porque cada cambio rehace la imagen y da un pequeño tirón.
const ESCALONES = [0.6, 0.75, 1, 1.25, 1.5]
// Se empieza según el tamaño de la pantalla: unos 1.6 millones de pixeles como máximo.
// Lo que más le cuesta a la tarjeta de video es la cantidad de pixeles.
const PIXELES = 1.6e6
const ESCALON_INICIAL = Math.max(
  0,
  ESCALONES.findLastIndex((n) => n <= Math.sqrt(PIXELES / (innerWidth * innerHeight))),
)

// 1 → "01"
const dosCifras = (numero) => String(numero).padStart(2, '0')

function App() {
  const [indice, setIndice] = useState(0) // moto que se ve
  const [elegida, setElegida] = useState(0) // moto marcada en el selector
  const [cambiando, setCambiando] = useState(false) // true = una sale rodando y entra otra
  const moto = MOTOS[indice]
  const [zonas, setZonas] = useState(null) // piezas encontradas en la moto
  const [activa, setActiva] = useState(null) // número de la pieza elegida, o null
  const zona = zonas?.[activa] ?? null
  const [detalle, setDetalle] = useState(false) // true = se ven los números de las piezas
  const [escalon, setEscalon] = useState(ESCALON_INICIAL) // posición en ESCALONES
  const nitidezFija = useRef(false) // true = ya no cambia más
  const [entrando, setEntrando] = useState(true) // true = todavía se ve la entrada
  const [preparada, setPreparada] = useState(false) // true = moto cargada y escena lista
  const [encendida, setEncendida] = useState(false) // true = ya se quitó la pantalla negra

  // Al entrar o salir de los detalles, el botón que tocaste se esconde.
  // Pasamos la selección al botón que aparece, para no perder el lugar con el teclado.
  const botonVer = useRef(null)
  const botonVolver = useRef(null)
  const detalleAntes = useRef(detalle)
  useEffect(() => {
    if (detalleAntes.current === detalle) return // al cargar la página no se mueve nada
    detalleAntes.current = detalle
    const boton = detalle ? botonVolver : botonVer
    boton.current.focus()
  }, [detalle])

  // La entrada avisa que ya puede salir el menú.
  // useCallback la deja siempre igual, para que la entrada no se reinicie.
  const terminarEntrada = useCallback(() => setEntrando(false), [])
  const prepararListo = useCallback(() => setPreparada(true), [])
  const encenderEscena = useCallback(() => setEncendida(true), [])

  // Elegir una pieza (con su número o tocándola en la moto)
  const elegir = (i) => {
    if (cambiando) return
    setDetalle(true)
    setActiva(i)
  }

  // Elegir otra moto en el selector. Con "menos movimiento" cambia de golpe.
  const cambiarMoto = (i) => {
    if (cambiando || i === elegida || !zonas) return
    setElegida(i)
    if (SIN_MOVIMIENTO) setIndice(i)
    else setCambiando(true)
  }

  // Volver (o Esc): de una pieza regresa a los números; de los números, al inicio
  const volver = () => {
    if (entrando) return
    if (activa !== null) setActiva(null)
    else setDetalle(false)
  }

  // Se vuelve a conectar cuando cambia la pieza, para que "volver" sepa en cuál estás
  useEffect(() => {
    const alPresionar = (evento) => {
      if (evento.key === 'Escape') volver()
    }
    addEventListener('keydown', alPresionar)
    return () => removeEventListener('keydown', alPresionar)
  })

  return (
    <main>
      {/* Todo el menú. Aparece despacio cuando termina la entrada. */}
      <div id="interfaz" className={entrando ? undefined : 'visible'} inert={entrando}>
        {/* Arriba: nombre del sitio a la izquierda, número de moto a la derecha */}
        <header className="arriba">
          <p className="chico claro">El Garaje</p>
          <p className="chico" aria-label={`Moto ${indice + 1} de ${MOTOS.length}`}>
            {dosCifras(indice + 1)} / {dosCifras(MOTOS.length)}
          </p>
        </header>

        {/* Ficha de la moto, a la izquierda. Se esconde al ver los detalles. */}
        <section className={cambiando ? 'ficha oculta' : 'ficha'} hidden={detalle} inert={cambiando}>
          <p className="chico">{moto.marca}</p>
          <h1 className="titulo">{moto.nombre}</h1>
          <p className="chico">{moto.linea}</p>
          <button
            ref={botonVer}
            type="button"
            className="boton principal"
            onClick={() => setDetalle(true)}
          >
            Ver detalles
          </button>
        </section>

        {/* Selector de motos, abajo */}
        <nav id="selector" aria-label="Elegir moto" hidden={detalle}>
          {MOTOS.map((m, i) => (
            // La lista no cambia de orden, así que el número sirve de key
            <button
              key={i}
              type="button"
              className="boton"
              aria-pressed={i === elegida}
              onClick={() => cambiarMoto(i)}
            >
              {dosCifras(i + 1)} {m.corto}
            </button>
          ))}
        </nav>

        <button
          ref={botonVolver}
          type="button"
          className="boton"
          id="volver"
          hidden={!detalle}
          onClick={volver}
        >
          Volver
        </button>

        {detalle && !zona && (
          <p className="chico" id="ayuda">
            Toca un número
          </p>
        )}

        {/* Datos de la pieza elegida, a la derecha y sin caja.
          key hace que la animación de entrada se repita al cambiar de pieza. */}
        {zona && <div id="sombra" />}

        {/* Esta caja siempre está, para que el lector de pantalla note cuando cambian los datos */}
        <div aria-live="polite">
          {zona && (
            <section id="datos" key={zona.nombre}>
              <p className="chico">{dosCifras(activa + 1)}</p>
              <h2 className="titulo">{zona.nombre}</h2>
              <dl>
                {(moto.datos[zona.nombre] ?? []).map(([nombre, valor]) => (
                  <div key={nombre}>
                    <dt>{nombre}</dt>
                    <dd>{valor}</dd>
                  </div>
                ))}
              </dl>
              {moto.notas[zona.nombre] && <p className="nota">{moto.notas[zona.nombre]}</p>}
              <a className="chico fuente" href={moto.fuente.enlace} target="_blank" rel="noreferrer">
                {moto.fuente.texto}
              </a>
            </section>
          )}
        </div>
      </div>

      {/* Canvas crea la escena: el "cuarto" donde vive todo lo 3D */}
      <Canvas
        // Mientras la pantalla negra tapa todo, la escena no se dibuja:
        // así la computadora tiene fuerza para la barra y la bienvenida
        frameloop={encendida ? 'always' : 'never'}
        shadows="percentage"
        dpr={Math.min(devicePixelRatio, ESCALONES[escalon])} // nunca más nítido que la pantalla
        camera={{ position: CAMARA_INICIAL, fov: 35 }}
        // La cámara también ve la capa del escenario (el taller); el reflejo no
        onCreated={(estado) => {
          estado.camera.layers.enable(CAPA_ESCENARIO)
          window.__medir = estado // TEMPORAL para medir
        }}
      >
        {/* Fondo casi negro y niebla que esconde la orilla del piso */}
        <color attach="background" args={['#070707']} />
        <fog attach="fog" args={['#070707', 8, 20]} />

        {/* Nitidez que se ajusta sola: si la computadora no alcanza, baja un escalón; si va sobrada, sube uno.
            Empieza a medir cuando se prenden las luces (antes la escena está quieta).
            Si sube y baja 3 veces, se queda donde está para no dar más tirones. */}
        {encendida && (
          <PerformanceMonitor
            flipflops={3}
            onIncline={() => !nitidezFija.current && setEscalon((e) => Math.min(e + 1, ESCALONES.length - 1))}
            onDecline={() => !nitidezFija.current && setEscalon((e) => Math.max(e - 1, 0))}
            onFallback={() => (nitidezFija.current = true)}
          />
        )}

        <Sombras moviendo={cambiando} moto={indice} />

        <Luces />
        <Plataforma />
        <Taller />

        {/* Mientras la moto se descarga, Suspense espera sin romper la página */}
        <Suspense fallback={null}>
          <Moto
            activa={activa}
            onZonas={setZonas}
            onElegir={elegir}
            cambiando={cambiando}
            onSalio={() => setIndice(elegida)} // ya se fue: se cambian los textos
            onLlego={() => setCambiando(false)}
          />
        </Suspense>

        {/* Deja todo listo detrás de la barra de carga */}
        <Preparar lista={zonas !== null} encendida={encendida} onPreparada={prepararListo} />

        {/* Los números solo salen al ver los detalles (y saltan al aparecer) */}
        {zonas && detalle && <Rombos zonas={zonas} activa={activa} onElegir={elegir} />}
        <Camara zona={zona} cambiando={cambiando} />
        <Encuadre detalle={detalle} viendoPieza={zona !== null} />

        {/* La cámara da vueltas sola y se detiene mientras ves una pieza o arrastras */}
        <OrbitControls
          makeDefault // así Camara.jsx puede moverla
          target={CENTRO} // hacia dónde mira la cámara
          enabled={!cambiando} // no se puede arrastrar mientras cambia la moto
          // quieta en detalles (para tocar los números) y con "menos movimiento"
          autoRotate={encendida && !SIN_MOVIMIENTO && !detalle && !cambiando}
          autoRotateSpeed={2}
          enablePan={false} // no deja mover la moto fuera del centro
          minDistance={zona ? 1 : 2} // lo más cerca que puedes acercarte (más cerca al ver una pieza)
          maxDistance={9} // lo más lejos (en celular la cámara necesita más espacio)
          maxPolarAngle={Math.PI * 0.49} // no deja pasar por debajo del piso
        />
      </Canvas>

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

      {/* Pantalla negra del principio (va al final para quedar encima) */}
      <Entrada preparada={preparada} onEncender={encenderEscena} onTerminar={terminarEntrada} />
    </main>
  )
}

export default App
