import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const haciaCamara = new THREE.Vector3()

// Números sobre cada pieza. Al tocarlos, la cámara viaja a esa pieza.
function Rombos({ zonas, activa, visible = true, onElegir }) {
  const grupos = useRef([])

  // Cada número se pone en el costado de la pieza que mira la cámara,
  // para que no quede flotando del otro lado de la moto
  useFrame(({ camera }) => {
    zonas.forEach((zona, i) => {
      const grupo = grupos.current[i]
      if (!grupo) return
      haciaCamara.subVectors(camera.position, zona.centro)
      const costado = haciaCamara.dot(zona.lado) >= 0 ? 1 : -1
      grupo.position.copy(zona.centro).addScaledVector(zona.lado, costado * zona.mitad)
    })
  })

  return zonas.map((zona, i) => (
    <group
      key={zona.nombre}
      position={zona.centro}
      ref={(grupo) => {
        grupos.current[i] = grupo
      }}
    >
      {/* Html pone un botón normal de la página encima del punto 3D */}
      <Html center zIndexRange={[1, 0]}>
        <button
          type="button"
          className={visible ? 'rombo' : 'rombo oculta'}
          style={{ '--orden': i }}
          aria-label={zona.nombre}
          aria-pressed={activa === i}
          inert={!visible}
          aria-hidden={!visible}
          onClick={() => onElegir(i)}
        >
          <span>{i + 1}</span>
          <em>{zona.nombre}</em>
        </button>
      </Html>
    </group>
  ))
}

export default Rombos
