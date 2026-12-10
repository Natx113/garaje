// Sombras solo cuando hacen falta.
// Para hacer las sombras, la tarjeta de video dibuja la moto otra vez desde cada foco.
// Como la moto está quieta (la que gira es la cámara), las sombras no cambian:
// las calculamos una vez al inicio y otra cuando llega una moto nueva.
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

// moto: número de la moto que ya está montada en la escena.
function Sombras({ moto }) {
  const leer = useThree((estado) => estado.get) // da el estado actual de la escena

  // Apaga el cálculo automático y pide uno nuevo al empezar o cuando cambia la moto
  useEffect(() => {
    const { shadowMap } = leer().gl
    shadowMap.autoUpdate = false
    shadowMap.needsUpdate = true
  }, [leer, moto])

  return null
}

export default Sombras
