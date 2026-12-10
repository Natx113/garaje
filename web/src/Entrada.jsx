// La entrada: pantalla negra, "Bienvenido al garaje" y la barra de carga.
// Cuando la moto está lista y pasó el texto (o se tocó "Saltar"), se prenden las luces.
import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { encender } from './encendido.js'
import { SIN_MOVIMIENTO } from './zonas.js'

const BIENVENIDA = 3000 // milisegundos que dura el texto
const ESPERA_MENU = 2400 // milisegundos entre que se prenden las luces y aparece el menú

// lista: la moto ya cargó. onTerminar: avisa que ya puede salir el menú.
function Entrada({ lista, onTerminar }) {
  const { progress, errors } = useProgress()
  const [paso, setPaso] = useState(SIN_MOVIMIENTO) // true = ya pasó el texto
  const [saltada, setSaltada] = useState(SIN_MOVIMIENTO)
  const fuera = lista && (paso || saltada) // la pantalla negra se va

  // El texto dura 3 segundos
  useEffect(() => {
    const reloj = setTimeout(() => setPaso(true), BIENVENIDA)
    return () => clearTimeout(reloj)
  }, [])

  // Prende las luces y, un rato después, muestra el menú (al saltar, de inmediato)
  useEffect(() => {
    if (!fuera) return
    encender(saltada)
    const reloj = setTimeout(onTerminar, saltada ? 0 : ESPERA_MENU)
    return () => clearTimeout(reloj)
  }, [fuera, saltada, onTerminar])

  return (
    <div id="entrada" className={fuera ? 'fuera' : undefined} inert={fuera}>
      <h1 className="titulo">Bienvenido al garaje</h1>

      {/* Barra de carga: una línea que se llena */}
      <div id="carga" hidden={lista}>
        <i style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      {errors.length > 0 && (
        <p className="chico" id="error" role="alert">
          No se pudo cargar la moto. Revisa tu conexión y recarga la página.
        </p>
      )}

      <button type="button" className="boton" id="saltar" onClick={() => setSaltada(true)}>
        Saltar
      </button>
    </div>
  )
}

export default Entrada
