// Lo que va pegado a cada pared: tablero, estantes, llantas y gabinete.
// Medidas copiadas de la maqueta (prueba/taller.js). x a lo ancho, y hacia arriba, z hacia la moto.
import { acero, cromo, cuero, guinda, hule, lamina, perfo, pintura } from './materiales.js'
import { Aro, Caja, Cilindro } from './Piezas.jsx'

const ACOSTADO = Math.PI / 2

// Llave de boca y estrías
function Llave({ largo, x, y, z }) {
  return (
    <>
      <Caja m={cromo} tam={[0.028, largo, 0.014]} position={[x, y, z]} />
      <Aro m={cromo} radio={0.036} grosor={0.012} position={[x, y - largo / 2 - 0.03, z]} />
      {/* La boca es una dona abierta */}
      <Aro
        m={cromo}
        radio={0.036}
        grosor={0.013}
        arco={Math.PI * 1.5}
        position={[x, y + largo / 2 + 0.03, z]}
        rotation-z={Math.PI * 0.75}
      />
    </>
  )
}

// Llanta con su rin de 5 rayos
function Llanta({ x, y, z }) {
  return (
    <>
      <Aro m={hule} radio={0.36} grosor={0.095} position={[x, y, z]} />
      {[0.3, 0.42].map((r) => (
        <Aro key={r} m={hule} radio={r} grosor={0.012} position={[x, y, z + 0.08]} />
      ))}
      <Aro m={cromo} radio={0.25} grosor={0.018} position={[x, y, z]} />
      <Aro m={pintura} radio={0.22} grosor={0.025} position={[x, y, z]} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i * Math.PI * 2) / 5
        return (
          <Caja
            key={i}
            m={pintura}
            tam={[0.035, 0.22, 0.03]}
            position={[x - Math.sin(a) * 0.11, y + Math.cos(a) * 0.11, z]}
            rotation-z={a}
          />
        )
      })}
      <Cilindro m={cromo} radio={0.05} alto={0.09} position={[x, y, z]} rotation-x={ACOSTADO} />
    </>
  )
}

// 1) Tablero de herramientas con banco de trabajo
function Tablero() {
  return (
    <>
      <Caja m={perfo} tam={[3.1, 1.35, 0.05]} position={[0, 1.78, 0.12]} />
      {[1.08, 2.48].map((y) => (
        <Caja key={y} m={acero} tam={[3.2, 0.04, 0.09]} position={[0, y, 0.13]} />
      ))}
      {/* 8 llaves, de la más grande a la más chica */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Llave key={i} largo={0.56 - i * 0.042} x={-1.35 + i * 0.15} y={1.88} z={0.18} />
      ))}
      {/* Dos martillos */}
      {[
        [0.1, 0.5],
        [0.32, 0.42],
      ].map(([x, largo]) => (
        <group key={x}>
          <Caja m={cuero} tam={[0.045, largo, 0.04]} borde={0.02} position={[x, 1.8, 0.18]} />
          <Caja m={acero} tam={[0.2, 0.075, 0.065]} position={[x, 1.8 + largo / 2 + 0.02, 0.19]} />
        </group>
      ))}
      {/* Destornilladores */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 0.58 + i * 0.1
        return (
          <group key={i}>
            <Cilindro m={i % 3 ? pintura : guinda} radio={0.022} alto={0.14} position={[x, 2.06, 0.18]} />
            <Cilindro m={cromo} radio={0.007} alto={0.24} position={[x, 1.87, 0.18]} />
          </group>
        )
      })}
      {/* Rollo de manguera */}
      <Aro m={hule} radio={0.2} grosor={0.025} position={[1.28, 1.42, 0.17]} />
      <Aro m={hule} radio={0.17} grosor={0.022} position={[1.28, 1.42, 0.19]} />

      {/* Banco con cajonera */}
      <Caja m={acero} tam={[3.3, 0.07, 0.78]} position={[0, 0.92, 0.5]} />
      {[-1.55, 1.55].map((x) => (
        <Caja key={x} m={pintura} tam={[0.08, 0.9, 0.68]} position={[x, 0.45, 0.5]} />
      ))}
      <Caja m={pintura} tam={[1.2, 0.66, 0.64]} borde={0.025} position={[0.7, 0.52, 0.5]} />
      {[0, 1, 2, 3].map((i) => (
        <Caja key={i} m={cromo} tam={[1.0, 0.018, 0.025]} position={[0.7, 0.32 + i * 0.15, 0.835]} />
      ))}
      {/* Caja de herramientas y botes sobre el banco */}
      <Caja m={guinda} tam={[0.46, 0.2, 0.28]} borde={0.035} position={[-0.95, 1.06, 0.48]} />
      <Caja m={cromo} tam={[0.2, 0.02, 0.03]} position={[-0.95, 1.19, 0.48]} />
      {[
        [0.55, 0.26],
        [0.72, 0.2],
        [0.86, 0.3],
      ].map(([x, alto]) => (
        <group key={x}>
          <Cilindro m={cromo} radio={0.05} alto={alto} position={[x, 0.955 + alto / 2, 0.4]} />
          <Cilindro m={pintura} radio={0.052} alto={alto * 0.5} position={[x, 0.955 + alto / 2, 0.4]} />
        </group>
      ))}
    </>
  )
}

// Maleta de herramientas con franja y manija
function Maleta({ m, ancho, alto, x, y }) {
  return (
    <>
      <Caja m={m} tam={[ancho, alto, 0.42]} borde={0.035} position={[x, y + alto / 2, 0.4]} />
      <Caja m={acero} tam={[ancho + 0.01, 0.015, 0.43]} position={[x, y + alto * 0.65, 0.4]} />
      <Caja m={cromo} tam={[ancho * 0.28, 0.03, 0.03]} position={[x, y + alto * 0.45, 0.62]} />
    </>
  )
}

// 2) Estantería de acero con maletas y botes
function Estantes() {
  return (
    <>
      {[-1.45, 0, 1.45].flatMap((x) =>
        [0.14, 0.66].map((z) => <Caja key={`${x},${z}`} m={pintura} tam={[0.05, 2.5, 0.05]} position={[x, 1.25, z]} />),
      )}
      {[0.35, 1.05, 1.75, 2.45].map((y) => (
        <group key={y}>
          <Caja m={acero} tam={[2.95, 0.035, 0.56]} position={[0, y, 0.4]} />
          <Caja m={pintura} tam={[2.95, 0.05, 0.02]} position={[0, y - 0.02, 0.69]} />
        </group>
      ))}
      <Maleta m={lamina} ancho={0.75} alto={0.42} x={-0.95} y={0.37} />
      <Maleta m={pintura} ancho={0.55} alto={0.3} x={-0.2} y={0.37} />
      <Maleta m={guinda} ancho={0.62} alto={0.3} x={0.85} y={1.07} />
      <Maleta m={pintura} ancho={0.5} alto={0.4} x={-0.9} y={1.07} />
      <Maleta m={lamina} ancho={0.8} alto={0.26} x={0.7} y={0.37} />
      {/* Botes de aceite */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = -1.2 + i * 0.21
        return (
          <group key={i}>
            <Cilindro m={i % 2 ? cromo : pintura} radio={0.075} alto={0.26} position={[x, 1.9, 0.4]} />
            <Cilindro m={acero} radio={0.04} alto={0.04} position={[x, 2.05, 0.4]} />
          </group>
        )
      })}
      <Llanta x={0.85} y={2.2} z={0.4} />
    </>
  )
}

// 3) Llantas colgadas en un soporte, y dos tambos
function Llantas() {
  return (
    <>
      <Caja m={acero} tam={[3.2, 0.06, 0.1]} position={[0, 2.28, 0.16]} />
      {[-1.05, 0, 1.05].map((x) => (
        <group key={x}>
          <Caja m={cromo} tam={[0.04, 0.3, 0.05]} position={[x, 2.12, 0.2]} />
          <Llanta x={x} y={1.68} z={0.24} />
        </group>
      ))}
      {[
        [-1.1, 0.55, pintura],
        [-0.4, 0.48, guinda],
      ].map(([x, z, m]) => (
        <group key={x}>
          <Cilindro m={m} radio={0.31} alto={0.95} position={[x, 0.48, z]} />
          {[0.03, 0.3, 0.66, 0.95].map((y) => (
            <Aro key={y} m={acero} radio={0.315} grosor={0.014} position={[x, y, z]} rotation-x={ACOSTADO} />
          ))}
        </group>
      ))}
    </>
  )
}

// 4) Gabinete de herramientas con un casco encima y un cuadro
function Gabinete() {
  return (
    <>
      <Caja m={pintura} tam={[2, 1.15, 0.62]} borde={0.04} position={[0, 0.7, 0.48]} />
      <Caja m={acero} tam={[2.08, 0.05, 0.68]} position={[0, 1.3, 0.48]} />
      {/* 5 filas de cajones, con su jaladera */}
      {[0, 1, 2, 3, 4].flatMap((fila) =>
        [-0.49, 0.49].map((x) => {
          const y = 0.28 + fila * 0.21
          return (
            <group key={`${fila},${x}`}>
              <Caja m={pintura} tam={[0.92, 0.18, 0.03]} position={[x, y, 0.8]} />
              <Caja m={cromo} tam={[0.76, 0.02, 0.025]} position={[x, y + 0.055, 0.83]} />
            </group>
          )
        }),
      )}
      {/* Ruedas */}
      {[-0.85, 0.85].map((x) => (
        <Cilindro key={x} m={hule} radio={0.07} alto={0.09} position={[x, 0.07, 0.7]} rotation-z={ACOSTADO} />
      ))}
      {/* Casco: una esfera un poco aplastada y la mica de cromo */}
      <mesh material={pintura} position={[-0.5, 1.52, 0.5]} scale={[1, 0.93, 1.1]}>
        <sphereGeometry args={[0.2, 48, 32]} />
      </mesh>
      <mesh material={cromo} position={[-0.5, 1.52, 0.5]} scale={[1, 0.93, 1.1]}>
        <sphereGeometry args={[0.202, 48, 16, Math.PI * 0.15, Math.PI * 0.7, Math.PI * 0.34, Math.PI * 0.22]} />
      </mesh>
      {/* Tres botes */}
      {[0, 1, 2].map((i) => (
        <Cilindro key={i} m={i === 1 ? guinda : cromo} radio={0.06} alto={0.28} position={[0.25 + i * 0.19, 1.47, 0.45]} />
      ))}
      {/* Cuadro con marco */}
      <Caja m={acero} tam={[1.5, 0.75, 0.04]} position={[0, 2.15, 0.12]} />
      <Caja m={pintura} tam={[1.42, 0.67, 0.02]} position={[0, 2.15, 0.15]} />
    </>
  )
}

// Los 4 se repiten dos veces alrededor del taller: pared 0 = tablero, 1 = estantes...
const DECORADOS = [Tablero, Estantes, Llantas, Gabinete]

export function Decorado({ pared }) {
  const Elegido = DECORADOS[pared % DECORADOS.length]
  return <Elegido />
}
