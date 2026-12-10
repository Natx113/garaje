// El taller: 8 paredes de lámina en forma de octágono alrededor de la moto,
// cada una con sus herramientas (Decorados.jsx).
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Decorado } from './Decorados.jsx'
import { niveles } from './encendido.js'
import { acero, cromo, hule, lamina, pintura } from './materiales.js'
import { CAPA_ESCENARIO, VISTA_INICIAL } from './medidas.js'
import { Caja, Cilindro, Fusionar } from './Piezas.jsx'

const RADIO = 7 // distancia del centro a cada pared
const ANCHO = 2 * RADIO * Math.tan(Math.PI / 8) // ancho de cada pared para cerrar el octágono
const ANCHO_PLACA = ANCHO / 4
const PAREDES_CON_LUZ = [0, 3, 5] // igual que en la maqueta
const FUERZA_LUZ = 7 // intensidad de cada luz de pared ya encendida

// La primera pared queda justo detrás de la moto en la vista inicial
const ANGULO_FONDO = Math.atan2(VISTA_INICIAL[0], VISTA_INICIAL[2]) + Math.PI
const PAREDES = Array.from({ length: 8 }, (_, i) => {
  const angulo = ANGULO_FONDO + (i * Math.PI) / 4
  // "hacia": flecha que apunta del centro a la pared
  return { angulo, hacia: new THREE.Vector3(Math.sin(angulo), 0, Math.cos(angulo)) }
})

// 4 columnas × 4 filas de placas, cada una con un remache en cada esquina
const PLACAS = []
const REMACHES = []
for (let c = 0; c < 4; c++) {
  const x = -ANCHO / 2 + ANCHO_PLACA * (c + 0.5)
  for (let f = 0; f < 4; f++) {
    const y = 0.62 + f * 1.2
    PLACAS.push([x, y])
    for (const dx of [-1, 1]) {
      for (const dy of [-1, 1]) REMACHES.push([x + dx * (ANCHO_PLACA / 2 - 0.09), y + dy * 0.5])
    }
  }
}

// Una pared vista de frente: x a lo ancho, y hacia arriba, z hacia la moto
function Pared() {
  return (
    <>
      {/* Fondo negro por si se asoma algo entre placas */}
      <mesh material={hule} position={[0, 2.5, -0.04]}>
        <planeGeometry args={[ANCHO, 5]} />
      </mesh>

      {/* Placas de metal con juntas y remaches */}
      {PLACAS.map(([x, y]) => (
        <Caja
          key={`${x},${y}`}
          m={lamina}
          tam={[ANCHO_PLACA - 0.025, 1.175, 0.05]}
          borde={0.018}
          position={[x, y, 0]}
        />
      ))}
      {REMACHES.map(([x, y]) => (
        <mesh key={`${x},${y}`} material={acero} position={[x, y, 0.028]}>
          <sphereGeometry args={[0.016, 10, 6]} />
        </mesh>
      ))}

      {/* Columna de acero en la esquina */}
      <Caja m={pintura} tam={[0.24, 5, 0.1]} position={[ANCHO / 2, 2.5, 0.07]} />
      {[-0.13, 0.13].map((dx) => (
        <Caja key={dx} m={acero} tam={[0.025, 5, 0.16]} position={[ANCHO / 2 + dx, 2.5, 0.09]} />
      ))}

      {/* Dos tuberías a lo largo, con sus abrazaderas */}
      {[
        [2.82, 0.032, acero],
        [2.93, 0.018, cromo],
      ].map(([y, radio, m]) => (
        <group key={y}>
          <Cilindro m={m} radio={radio} alto={ANCHO} position={[0, y, 0.16]} rotation-z={Math.PI / 2} />
          {[-1.9, 0, 1.9].map((x) => (
            <Caja key={x} m={pintura} tam={[0.05, radio * 2.6, 0.16]} position={[x, y, 0.09]} />
          ))}
        </group>
      ))}

      {/* Zócalo */}
      <Caja m={pintura} tam={[ANCHO, 0.16, 0.09]} position={[0, 0.08, 0.06]} />
    </>
  )
}

// ligero: modo ligero (solo queda la luz de la pared del fondo)
function Taller({ ligero }) {
  const paredes = useRef([])
  const luces = useRef([])

  // Cada cuadro: esconde la pared que quede entre la cámara y la moto,
  // y al entrar sube la luz de las paredes
  useFrame(({ camera }) => {
    PAREDES.forEach(({ hacia }, i) => {
      paredes.current[i].visible = camera.position.dot(hacia) < RADIO - 1.2
    })
    const { ambiente } = niveles()
    luces.current.forEach((luz) => luz && (luz.intensity = FUERZA_LUZ * ambiente))
  })

  return (
    <>
      {PAREDES.map(({ angulo, hacia }, i) => (
        <group
          key={i}
          ref={(g) => {
            paredes.current[i] = g
          }}
        >
          <Fusionar capa={CAPA_ESCENARIO} position={hacia.clone().multiplyScalar(RADIO)} rotation-y={angulo + Math.PI}>
            <Pared />
            <Decorado pared={i} />
          </Fusionar>
        </group>
      ))}

      {/* Luz cálida que baña 3 paredes, sin foco a la vista.
          Van fuera de las paredes para que no se apaguen cuando una pared se esconde.
          Cada luz se calcula en cada pixel de toda la escena (~2.5 ms por cuadro);
          en modo ligero solo queda la primera, la del fondo en la vista inicial. */}
      {PAREDES_CON_LUZ.slice(0, ligero ? 1 : undefined).map((i, n) => (
        <pointLight
          key={i}
          ref={(l) => {
            luces.current[n] = l
          }}
          position={[PAREDES[i].hacia.x * (RADIO - 1.3), 2.7, PAREDES[i].hacia.z * (RADIO - 1.3)]}
          color="#ffd2a0"
          intensity={0} // empieza apagada; useFrame la sube
          distance={5.5} // más allá de esto ya no ilumina
          decay={1.5} // qué tan rápido se apaga con la distancia
        />
      ))}
    </>
  )
}

export default Taller
