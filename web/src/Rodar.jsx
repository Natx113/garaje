import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ALTURA } from './medidas.js'

const ESPERA = 1200 // milisegundos para que la cámara se acomode antes de arrancar
const VIAJE = 1300 // milisegundos que tarda en salir (y lo mismo en entrar)
const LEJOS = 7 // hasta dónde se va, ya escondida en lo oscuro

// Cambio de moto: la que está sale rodando hacia adelante y la nueva entra por atrás.
// onSalio avisa cuando ya no se ve; onLlego, cuando la nueva quedó en su lugar.
function Rodar({ frente, ruedas, cambiando, onSalio, onLlego, children }) {
  const grupo = useRef(null)
  const paso = useRef(null) // en qué parte del cambio va

  // Pone la moto a cierta distancia del centro y gira las ruedas lo que avanzó
  const colocar = (distancia) => {
    grupo.current.position.copy(frente).multiplyScalar(distancia)
    // Al salir de la plataforma baja al piso
    grupo.current.position.y = -ALTURA * THREE.MathUtils.clamp(Math.abs(distancia) - 0.4, 0, 1)
    ruedas.forEach(({ eje, lado, radio }) => eje.quaternion.setFromAxisAngle(lado, -distancia / radio))
  }

  useFrame(() => {
    if (!cambiando) {
      paso.current = null
      return
    }
    const ahora = performance.now()
    paso.current ??= { nombre: 'espera', inicio: ahora }
    const { nombre, inicio } = paso.current

    if (nombre === 'espera') {
      if (ahora - inicio >= ESPERA) paso.current = { nombre: 'sale', inicio: ahora }
      return
    }
    if (nombre === 'listo') return // ya terminó; espera a que App se entere

    const t = Math.min((ahora - inicio) / VIAJE, 1)
    if (nombre === 'sale') {
      colocar(LEJOS * t ** 3) // arranca despacio y acelera
      if (t === 1) {
        onSalio()
        paso.current = { nombre: 'entra', inicio: ahora }
      }
    } else {
      colocar(-LEJOS * (1 - t) ** 3) // llega rápido y frena
      if (t === 1) {
        onLlego()
        paso.current = { nombre: 'listo', inicio: ahora }
      }
    }
  })

  return <group ref={grupo}>{children}</group>
}

export default Rodar
