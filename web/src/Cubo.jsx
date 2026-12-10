import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Cubo() {
  const cubo = useRef(null)

  // Se ejecuta en cada cuadro: gira el cubo poco a poco
  useFrame((estado, segundos) => {
    cubo.current.rotation.y += segundos * 0.6
  })

  return (
    <mesh ref={cubo}>
      {/* La forma: ancho, alto y fondo */}
      <boxGeometry args={[1.3, 1.3, 1.3]} />
      {/* El material: de qué está hecho */}
      <meshStandardMaterial color="#f5f5f3" roughness={0.4} />
    </mesh>
  )
}

export default Cubo
