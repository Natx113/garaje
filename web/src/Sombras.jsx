// Sombras solo cuando hacen falta.
// Para hacer las sombras, la tarjeta de video dibuja la moto otra vez desde cada foco.
// Como la moto casi siempre está quieta (la que gira es la cámara), las sombras no cambian:
// las calculamos una vez y solo las repetimos mientras la moto rueda.
import { useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

// moviendo: true mientras la moto rueda. moto: número de la moto que se ve.
function Sombras({ moviendo, moto }) {
  const leer = useThree((estado) => estado.get) // da el estado actual de la escena

  // Apaga el cálculo automático y pide uno nuevo al empezar, al cambiar de moto o al terminar de rodar
  useEffect(() => {
    const { shadowMap } = leer().gl
    shadowMap.autoUpdate = false
    shadowMap.needsUpdate = true
  }, [leer, moviendo, moto])

  // Mientras rueda, en cada cuadro
  useFrame(({ gl }) => {
    if (moviendo) gl.shadowMap.needsUpdate = true
  })

  return null
}

export default Sombras
