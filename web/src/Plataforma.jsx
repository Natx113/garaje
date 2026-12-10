// El piso y la plataforma redonda donde se para la moto
import { MeshReflectorMaterial } from '@react-three/drei'
import { ALTURA } from './medidas.js'
import { texturaConcreto, texturaTorneado } from './texturas.js'

const ACOSTADO = -Math.PI / 2 // giro para que un círculo quede horizontal
const TORNILLOS = Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12)

// Aro delgado de cromo
function Aro({ radio, grosor, y }) {
  return (
    <mesh position-y={y} rotation-x={Math.PI / 2}>
      <torusGeometry args={[radio, grosor, 8, 200]} />
      <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.22} />
    </mesh>
  )
}

// ligero: modo ligero (piso sin relieve y tapa sin reflejo)
function Plataforma({ ligero }) {
  return (
    <group>
      {/* Piso de concreto pulido */}
      <mesh rotation-x={ACOSTADO} receiveShadow>
        <circleGeometry args={[12, 96]} />
        {/* key: al cambiar de modo se crea un material nuevo, para que tome el cambio de relieve */}
        <meshStandardMaterial
          key={ligero ? 'ligero' : 'completo'}
          color="#100f0e"
          metalness={0.1}
          roughness={0.85}
          map={texturaConcreto}
          roughnessMap={texturaConcreto}
          bumpMap={ligero ? null : texturaConcreto} // el relieve cuesta ~2 ms por cuadro
          bumpScale={0.6}
        />
      </mesh>

      {/* Dos líneas marcadas en el piso */}
      {[2.05, 2.11].map((radio) => (
        <mesh key={radio} rotation-x={ACOSTADO} position-y={0.003}>
          <ringGeometry args={[radio, radio + 0.012, 160]} />
          <meshStandardMaterial color="#73767b" metalness={1} roughness={0.45} />
        </mesh>
      ))}

      {/* Cuerpo de la plataforma: un cilindro un poco más ancho abajo */}
      <mesh position-y={ALTURA / 2} receiveShadow>
        <cylinderGeometry args={[1.45, 1.52, ALTURA, 128]} />
        <meshStandardMaterial color="#151517" metalness={0.9} roughness={0.35} />
      </mesh>

      {/* Tapa de metal que refleja la moto.
          En modo ligero no refleja: el reflejo obliga a dibujar la moto otra vez (~4 ms por cuadro). */}
      <mesh rotation-x={ACOSTADO} position-y={ALTURA + 0.002} receiveShadow>
        <circleGeometry args={[1.43, 96]} />
        {ligero ? (
          <meshStandardMaterial
            color="#3a3a3d"
            metalness={0.6}
            roughness={0.7}
            roughnessMap={texturaTorneado}
            bumpMap={texturaTorneado}
            bumpScale={0.35}
          />
        ) : (
          <MeshReflectorMaterial
            color="#3a3a3d"
            metalness={0.6}
            roughness={0.7}
            roughnessMap={texturaTorneado}
            bumpMap={texturaTorneado}
            bumpScale={0.35}
            resolution={512} // nitidez del reflejo; va desenfocado, así que más no se nota y cuesta
            blur={[120, 40]} // desenfoque, como metal pulido
            mixBlur={0.8}
            mixStrength={25} // qué tan fuerte se ve el reflejo
            mirror={0.7}
          />
        )}
      </mesh>

      <Aro radio={1.45} grosor={0.011} y={ALTURA} />
      <Aro radio={1.2} grosor={0.003} y={ALTURA + 0.003} />
      <Aro radio={1.52} grosor={0.008} y={0.012} />

      {/* Tornillos alrededor */}
      {TORNILLOS.map((a) => (
        <mesh key={a} position={[Math.sin(a) * 1.37, ALTURA + 0.004, Math.cos(a) * 1.37]}>
          <cylinderGeometry args={[0.016, 0.016, 0.008, 16]} />
          <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.22} />
        </mesh>
      ))}

      {/* Filo de luz bajo la plataforma */}
      <mesh position-y={0.045} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.535, 0.004, 8, 200]} />
        <meshBasicMaterial color="#bfb7a8" />
      </mesh>
    </group>
  )
}

export default Plataforma
