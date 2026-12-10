import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerformanceMonitor, useGLTF } from '@react-three/drei'
import Atrapa from './Atrapa.jsx'
import Camara from './Camara.jsx'
import Encuadre from './Encuadre.jsx'
import { apagar, reencender, TIEMPO_APAGADO, TIEMPO_OSCURO, TIEMPO_REENCENDIDO } from './encendido.js'
import Entrada from './Entrada.jsx'
import Firma from './Firma.jsx'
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

// Para comparar a mano: ?ligero=1 fuerza el modo ligero y ?ligero=0 lo prohíbe.
// Sin nada en la dirección, se decide solo.
const LIGERO_FORZADO = new URLSearchParams(location.search).get('ligero')

// 1 → "01"
const dosCifras = (numero) => String(numero).padStart(2, '0')
const SALIDA_DATOS = SIN_MOVIMIENTO ? 0 : 380
const DURA_AVISO = 6000 // milisegundos que se ve el aviso de que una moto no cargó

function App() {
  const [indice, setIndice] = useState(0) // moto que se ve
  const [elegida, setElegida] = useState(0) // moto marcada en el selector
  const [faseCambio, setFaseCambio] = useState(null) // 'apagando' | 'oscuro' | 'reencendiendo' | null
  const [oscuroListo, setOscuroListo] = useState(false) // true cuando ya pasó el mínimo a oscuras
  const [motoLista, setMotoLista] = useState(null) // índice de la moto montada y lista para dibujarse
  const cambiando = faseCambio !== null // true mientras cambian luces y moto
  const [fallida, setFallida] = useState(null) // nombre de la moto que no se pudo descargar
  const motoBuena = useRef(null) // última moto que sí cargó
  const moto = MOTOS[indice]
  const [zonas, setZonas] = useState(null) // piezas encontradas en la moto
  const [activa, setActiva] = useState(null) // número de la pieza elegida, o null
  const zona = zonas?.[activa] ?? null
  const [detalle, setDetalle] = useState(false) // true = se ven los números de las piezas
  const [escalon, setEscalon] = useState(ESCALON_INICIAL) // posición en ESCALONES
  const nitidezFija = useRef(false) // true = ya no cambia más
  // Modo ligero: para computadoras que van justas. Quita detalles caros que casi no se notan:
  // 2 de las 3 luces de pared, el reflejo de la plataforma y el relieve del piso.
  const [ligero, setLigero] = useState(LIGERO_FORZADO === '1')
  const ligeroLibre = LIGERO_FORZADO === null // true = se puede activar solo
  const [entrando, setEntrando] = useState(true) // true = todavía se ve la entrada
  const [preparada, setPreparada] = useState(false) // true = moto cargada y escena lista
  const [encendida, setEncendida] = useState(false) // true = ya se quitó la pantalla negra
  const [datosVisibles, setDatosVisibles] = useState(null) // { zona, activa } mostrados mientras entra o sale
  const [datosAbiertos, setDatosAbiertos] = useState(false) // controla la clase .oculta de #datos
  const datosVisiblesRef = useRef(null)
  const [mostrarRombos, setMostrarRombos] = useState(false) // mantiene Rombos montado durante su salida

  // Desvanecido de #datos al abrir, cambiar de pieza o cerrar (sin setState síncrono en el efecto)
  useEffect(() => {
    const actual = datosVisiblesRef.current
    if (!zona) {
      if (!actual) return
      const t1 = setTimeout(() => setDatosAbiertos(false), 0)
      const t2 = setTimeout(() => {
        datosVisiblesRef.current = null
        setDatosVisibles(null)
      }, SALIDA_DATOS)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
      }
    }

    if (!actual) {
      const t = setTimeout(() => {
        const nuevo = { zona, activa }
        datosVisiblesRef.current = nuevo
        setDatosVisibles(nuevo)
        setDatosAbiertos(true)
      }, 0)
      return () => clearTimeout(t)
    }

    if (actual.zona === zona && actual.activa === activa) {
      const t = setTimeout(() => setDatosAbiertos(true), 0)
      return () => clearTimeout(t)
    }

    const t1 = setTimeout(() => setDatosAbiertos(false), 0)
    const t2 = setTimeout(() => {
      const nuevo = { zona, activa }
      datosVisiblesRef.current = nuevo
      setDatosVisibles(nuevo)
      setDatosAbiertos(true)
    }, SALIDA_DATOS)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [zona, activa])

  // Mantiene Rombos montado durante su transición de salida al cerrar los detalles
  useEffect(() => {
    const reloj = setTimeout(() => setMostrarRombos(detalle), detalle ? 0 : SALIDA_DATOS)
    return () => clearTimeout(reloj)
  }, [detalle])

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
  const activarLigero = useCallback(() => setLigero(true), [])
  const avisarMotoLista = useCallback((i) => {
    motoBuena.current = i
    setMotoLista(i)
  }, [])

  // Si una moto no se descarga, regresa a la anterior y avisa
  const alFallar = (rota) => {
    useGLTF.clear(rota.archivo) // olvida el intento fallido, para poder intentar otra vez
    const anterior = motoBuena.current
    if (anterior === null) return // falló la primera: la entrada ya muestra su aviso
    setFallida(rota.corto)
    setElegida(anterior)
    setIndice(anterior)
  }

  useEffect(() => {
    if (!fallida) return
    const reloj = setTimeout(() => setFallida(null), DURA_AVISO)
    return () => clearTimeout(reloj)
  }, [fallida])

  // Pasos del cambio de moto: apaga luces -> cambia a oscuras -> enciende cuando la nueva está lista
  useEffect(() => {
    if (faseCambio !== 'apagando') return
    const reloj = setTimeout(() => {
      setOscuroListo(false)
      setMotoLista(null)
      setIndice(elegida)
      setFaseCambio('oscuro')
    }, TIEMPO_APAGADO)
    return () => clearTimeout(reloj)
  }, [faseCambio, elegida])

  useEffect(() => {
    if (faseCambio !== 'oscuro') return
    const reloj = setTimeout(() => setOscuroListo(true), TIEMPO_OSCURO)
    return () => clearTimeout(reloj)
  }, [faseCambio])

  useEffect(() => {
    if (faseCambio !== 'oscuro' || !oscuroListo || motoLista !== elegida) return
    // Espera un cuadro a oscuras para que la moto y sus sombras ya estén listas al prender
    const cuadro = requestAnimationFrame(() => {
      reencender()
      setFaseCambio('reencendiendo')
    })
    return () => cancelAnimationFrame(cuadro)
  }, [faseCambio, oscuroListo, motoLista, elegida])

  useEffect(() => {
    if (faseCambio !== 'reencendiendo') return
    const reloj = setTimeout(() => setFaseCambio(null), TIEMPO_REENCENDIDO)
    return () => clearTimeout(reloj)
  }, [faseCambio])

  // Si ya va en la nitidez más baja y sigue lenta, entra el modo ligero
  const bajarCalidad = () => {
    if (nitidezFija.current) return
    if (escalon > 0) setEscalon(escalon - 1)
    else if (ligeroLibre) setLigero(true)
  }

  // Elegir una pieza (con su número o tocándola en la moto)
  const elegir = (i) => {
    if (cambiando) return
    setDetalle(true)
    setActiva(i)
  }

  // Elegir otra moto en el selector. Con "menos movimiento" cambia de golpe.
  const cambiarMoto = (i) => {
    if (cambiando || i === elegida || !zonas) return
    setFallida(null)
    setElegida(i)
    if (SIN_MOVIMIENTO) {
      setIndice(i)
      return
    }
    apagar()
    setFaseCambio('apagando')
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
      // Con el panel de la firma abierto, Esc solo cierra el panel
      if (evento.key === 'Escape' && !document.querySelector('dialog[open]')) volver()
    }
    addEventListener('keydown', alPresionar)
    return () => removeEventListener('keydown', alPresionar)
  })

  const fichaOculta = entrando || detalle || cambiando
  const selectorOculto = entrando || detalle
  const ayudaVisible = detalle && !zona

  return (
    <main>
      {/* Todo el menú. Aparece despacio cuando termina la entrada. */}
      <div id="interfaz" className={entrando ? undefined : 'visible'} inert={entrando}>
        {/* Arriba: nombre del sitio a la izquierda, número de moto a la derecha */}
        <header className={entrando ? 'arriba oculta' : 'arriba'}>
          <p className="chico claro">El Garaje</p>
          <div className="derecha">
            <Firma />
            <p
              className={cambiando ? 'chico contador oculta' : 'chico contador'}
              aria-label={`Moto ${indice + 1} de ${MOTOS.length}`}
            >
              {dosCifras(indice + 1)} / {dosCifras(MOTOS.length)}
            </p>
          </div>
        </header>

        {/* Ficha de la moto, a la izquierda. Se esconde al ver los detalles. */}
        <section
          className={fichaOculta ? 'ficha oculta' : 'ficha'}
          inert={fichaOculta}
          aria-hidden={fichaOculta}
        >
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
        <nav
          id="selector"
          aria-label="Elegir moto"
          className={selectorOculto ? 'oculta' : undefined}
          inert={selectorOculto}
          aria-hidden={selectorOculto}
        >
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

        {/* Esta línea siempre está, para que el lector de pantalla lea el aviso */}
        <p id="aviso" className="chico claro" role="alert">
          {fallida && !detalle && `No se pudo cargar la ${fallida}. Tócala para intentar otra vez.`}
        </p>

        <button
          ref={botonVolver}
          type="button"
          className={detalle ? 'boton' : 'boton oculta'}
          id="volver"
          inert={!detalle}
          aria-hidden={!detalle}
          onClick={volver}
        >
          Volver
        </button>

        <p className={ayudaVisible ? 'chico' : 'chico oculta'} id="ayuda" aria-hidden={!ayudaVisible}>
          Toca un número
        </p>

        {/* Datos de la pieza elegida, a la derecha y sin caja. */}
        <div id="sombra" className={zona ? 'visible' : undefined} aria-hidden="true" />

        {/* Esta caja siempre está, para que el lector de pantalla note cuando cambian los datos */}
        <div aria-live="polite">
          <section
            id="datos"
            className={datosAbiertos ? undefined : 'oculta'}
            inert={!datosAbiertos}
            aria-hidden={!datosAbiertos}
          >
            {datosVisibles && (
              <>
                <p className="chico">{dosCifras(datosVisibles.activa + 1)}</p>
                <h2 className="titulo">{datosVisibles.zona.nombre}</h2>
                <dl>
                  {(moto.datos[datosVisibles.zona.nombre] ?? []).map(([nombre, valor]) => (
                    <div key={nombre}>
                      <dt>{nombre}</dt>
                      <dd>{valor}</dd>
                    </div>
                  ))}
                </dl>
                {moto.notas[datosVisibles.zona.nombre] && (
                  <p className="nota">{moto.notas[datosVisibles.zona.nombre]}</p>
                )}
                {!moto.datos[datosVisibles.zona.nombre] && (
                  <p className="nota">Todavía no tenemos los datos oficiales de esta pieza.</p>
                )}
                {moto.fuente && (
                  <a className="chico fuente" href={moto.fuente.enlace} target="_blank" rel="noreferrer">
                    {moto.fuente.texto}
                  </a>
                )}
              </>
            )}
          </section>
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
        }}
      >
        {/* Fondo casi negro y niebla que esconde la orilla del piso */}
        <color attach="background" args={['#070707']} />
        <fog attach="fog" args={['#070707', 8, 20]} />

        {/* Nitidez que se ajusta sola: si la computadora no alcanza, baja un escalón
            (y en el más bajo, pasa al modo ligero); si va sobrada, sube uno.
            Empieza a medir cuando se prenden las luces (antes la escena está quieta).
            Si sube y baja 3 veces, se queda donde está para no dar más tirones. */}
        {encendida && (
          <PerformanceMonitor
            flipflops={3}
            onIncline={() => !nitidezFija.current && setEscalon((e) => Math.min(e + 1, ESCALONES.length - 1))}
            onDecline={bajarCalidad}
            onFallback={() => (nitidezFija.current = true)}
          />
        )}

        <Sombras moto={motoLista} />

        <Luces oscura={moto.oscura} />
        <Plataforma ligero={ligero} />
        <Taller ligero={ligero} />

        {/* Mientras la moto se descarga, Suspense espera sin romper la página */}
        <Suspense fallback={null}>
          {/* Atrapa: si la descarga falla, la página no se rompe. key lo reinicia con cada moto */}
          <Atrapa key={moto.archivo} onFallo={() => alFallar(moto)}>
            <Moto
              moto={moto}
              indice={indice}
              activa={activa}
              onZonas={setZonas}
              onElegir={elegir}
              onLista={avisarMotoLista}
            />
          </Atrapa>
        </Suspense>

        {/* Deja todo listo detrás de la barra de carga */}
        <Preparar
          lista={zonas !== null}
          medir={!ligero && ligeroLibre} // ya en ligero, o con el modo forzado, no hace falta medir
          encendida={encendida}
          onLigero={activarLigero}
          onPreparada={prepararListo}
        />

        {/* Los números solo salen al ver los detalles (y saltan al aparecer) */}
        {zonas && mostrarRombos && (
          <Rombos zonas={zonas} activa={activa} visible={detalle} onElegir={elegir} />
        )}
        <Camara zona={zona} moto={indice} />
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
      <footer className={entrando ? 'oculta' : undefined}>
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
