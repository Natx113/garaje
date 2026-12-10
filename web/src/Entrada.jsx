// La entrada, en dos partes:
// 1) Carga: pantalla negra con una barra. Mientras, se descarga la moto y se prepara la escena.
// 2) Bienvenida: ya con todo listo sale "Bienvenido al garaje" (1 s) y se prenden las luces.
// Así el texto no compite con la carga y su animación no se traba.
import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { encender } from './encendido.js'
import { SIN_MOVIMIENTO } from './zonas.js'

const BIENVENIDA = 1100 // milisegundos que dura el texto
const ESPERA_MENU = 1000 // milisegundos entre que se prenden las luces y aparece el menú

// preparada: la moto cargó y la escena está lista.
// onEncender: avisa que se quita la pantalla negra. onTerminar: avisa que ya puede salir el menú.
function Entrada({ preparada, onEncender, onTerminar }) {
  const { progress, errors } = useProgress()
  const [paso, setPaso] = useState(SIN_MOVIMIENTO) // true = ya pasó el texto
  const [saltada, setSaltada] = useState(SIN_MOVIMIENTO)
  const [saltadaAntes, setSaltadaAntes] = useState(SIN_MOVIMIENTO)
  const fuera = preparada && (paso || saltada) // la pantalla negra se va

  const saltar = () => {
    setSaltadaAntes(!preparada)
    setSaltada(true)
  }

  // El texto empieza cuando todo está listo y dura poco más de 1 segundo
  useEffect(() => {
    if (!preparada) return
    const reloj = setTimeout(() => setPaso(true), BIENVENIDA)
    return () => clearTimeout(reloj)
  }, [preparada])

  // Prende las luces y, un rato después, muestra el menú (al saltar, de inmediato)
  useEffect(() => {
    if (!fuera) return
    onEncender()
    encender(saltada)
    const reloj = setTimeout(onTerminar, saltada ? 0 : ESPERA_MENU)
    return () => clearTimeout(reloj)
  }, [fuera, saltada, onEncender, onTerminar])

  return (
    <div id="entrada" className={fuera ? 'fuera' : undefined} inert={fuera}>
      {/* Si tocas "Saltar" mientras carga, el texto ya no sale */}
      {preparada && !saltadaAntes && (
        <p className={saltada ? 'titulo saliendo' : 'titulo'}>Bienvenido al garaje</p>
      )}

      {/* Barra de carga: una línea que se llena. Llega al 90 % con la descarga;
          lo último es preparar la escena. */}
      <div
        id="carga"
        role="progressbar"
        aria-label="Cargando el garaje"
        aria-valuenow={Math.round(progress)}
        className={preparada ? 'oculta' : undefined}
        aria-hidden={preparada}
      >
        <i style={{ transform: `scaleX(${(progress / 100) * 0.9})` }} />
      </div>

      {errors.length > 0 && (
        <p className="chico" id="error" role="alert">
          No se pudo cargar la moto. Revisa tu conexión y recarga la página.
        </p>
      )}

      <button type="button" className="boton" id="saltar" onClick={saltar}>
        Saltar
      </button>
    </div>
  )
}

export default Entrada
