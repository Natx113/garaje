// Las luces del garaje. Dos focos sobre la moto: se ve el haz, no la lámpara.
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { niveles } from './encendido.js'
import { azar } from './texturas.js'

const FUERZA_FOCO = 21 // intensidad de cada foco ya encendido
const ENTORNO = 0.9 // qué tanto se reflejan los paneles de luz
const RELLENO = [0.5, 0.6] // las dos luces suaves

// Una moto negra se pierde en lo oscuro: lleva más reflejos y un contraluz que marca su silueta
const REFLEJOS_OSCURA = 1.6 // cuántas veces más se reflejan los paneles de luz
const CONTRALUZ = 1.6 // intensidad de la luz de atrás

// Cada foco va a un lado de la moto: arriba nace la luz y abajo termina
const DERECHA = new THREE.Vector3(3.2, 0, -3.4).normalize()
const FOCOS = [-1, 1].map((signo) => {
  const arriba = DERECHA.clone()
    .multiplyScalar(signo * 1.05)
    .setY(3.1)
  const abajo = DERECHA.clone()
    .multiplyScalar(signo * 0.35)
    .setY(0.2)
  const largo = arriba.distanceTo(abajo)
  const centro = arriba.clone().add(abajo).multiplyScalar(0.5)
  const inclinacion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    arriba.clone().sub(abajo).normalize(),
  )
  return { signo, arriba, abajo, largo, centro, inclinacion, polvo: crearPolvo(largo) }
})

// Reparte motas de polvo dentro del cono de luz (más ancho abajo)
function crearPolvo(largo) {
  const cantidad = 170
  const posiciones = new Float32Array(cantidad * 3)
  const fases = new Float32Array(cantidad)
  for (let i = 0; i < cantidad; i++) {
    const t = 0.12 + azar() * 0.75
    const r = (0.75 - 0.69 * t) * Math.sqrt(azar())
    const a = azar() * Math.PI * 2
    posiciones.set([Math.cos(a) * r, (t - 0.5) * largo, Math.sin(a) * r], i * 3)
    fases[i] = azar()
  }
  return { posiciones, fases }
}

// Los "shaders" son mini programas que pintan el haz y el polvo
const HAZ_VERTICES = `
  varying float alto; varying vec3 n; varying vec3 ojo;
  void main() {
    alto = uv.y;
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    n = normalMatrix * normal;
    ojo = -p.xyz;
    gl_Position = projectionMatrix * p;
  }`
// Se desvanece en las orillas y en las dos puntas
const HAZ_COLOR = `
  uniform float nivel; varying float alto; varying vec3 n; varying vec3 ojo;
  void main() {
    float borde = pow(abs(dot(normalize(n), normalize(ojo))), 2.5);
    float puntas = smoothstep(0.0, 0.45, alto) * (1.0 - smoothstep(0.8, 1.0, alto));
    gl_FragColor = vec4(1.0, 0.93, 0.82, puntas * borde * 0.11 * nivel);
  }`
const POLVO_VERTICES = `
  attribute float fase; uniform float tiempo; varying float brillo;
  void main() {
    vec3 p = position + vec3(sin(tiempo * 0.25 + fase * 6.3) * 0.05, sin(tiempo * 0.14 + fase * 20.0) * 0.1, cos(tiempo * 0.2 + fase * 11.0) * 0.05);
    brillo = 0.25 + 0.75 * abs(sin(tiempo * 0.5 + fase * 30.0));
    vec4 vista = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (6.0 + fase * 13.0) / -vista.z;
    gl_Position = projectionMatrix * vista;
  }`
const POLVO_COLOR = `
  uniform float nivel; varying float brillo;
  void main() {
    float punto = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
    gl_FragColor = vec4(1.0, 0.92, 0.78, punto * brillo * 0.45 * nivel);
  }`

function Foco({ arriba, abajo, largo, centro, inclinacion, polvo }) {
  const luz = useRef()
  const objetivo = useMemo(() => new THREE.Object3D(), [])
  const materialHaz = useRef()
  const materialPolvo = useRef()
  // Valores iniciales que leen los shaders (nivel 0 = apagado)
  const datosHaz = useMemo(() => ({ nivel: { value: 0 } }), [])
  const datosPolvo = useMemo(() => ({ nivel: { value: 0 }, tiempo: { value: 0 } }), [])

  // Se ejecuta en cada cuadro: hace flotar el polvo y sube la luz al entrar
  useFrame(({ clock }) => {
    const { focos } = niveles()
    luz.current.intensity = FUERZA_FOCO * focos
    materialHaz.current.uniforms.nivel.value = focos
    materialPolvo.current.uniforms.nivel.value = focos
    materialPolvo.current.uniforms.tiempo.value = clock.elapsedTime
  })

  return (
    <>
      {/* La luz de verdad, la que ilumina y hace sombra */}
      <spotLight
        ref={luz}
        position={arriba}
        target={objetivo}
        color="#fff1dc"
        intensity={0} // empieza apagado; useFrame la sube
        distance={9}
        angle={Math.PI / 5}
        penumbra={0.75}
        decay={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.02}
      />
      <primitive object={objetivo} position={[abajo.x, 0.4, abajo.z]} />

      {/* El haz visible: un cono casi transparente */}
      <group position={centro} quaternion={inclinacion}>
        <mesh>
          <cylinderGeometry args={[0.06, 0.75, largo, 64, 1, true]} />
          <shaderMaterial
            ref={materialHaz}
            uniforms={datosHaz}
            vertexShader={HAZ_VERTICES}
            fragmentShader={HAZ_COLOR}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[polvo.posiciones, 3]} />
            <bufferAttribute attach="attributes-fase" args={[polvo.fases, 1]} />
          </bufferGeometry>
          <shaderMaterial
            ref={materialPolvo}
            uniforms={datosPolvo}
            vertexShader={POLVO_VERTICES}
            fragmentShader={POLVO_COLOR}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </>
  )
}

function Luces({ oscura }) {
  const relleno = useRef([])
  const contra = useRef()

  // Al entrar, el relleno y los reflejos suben junto con el resto del taller
  useFrame(({ scene, camera }) => {
    const { ambiente } = niveles()
    relleno.current.forEach((luz, i) => (luz.intensity = RELLENO[i] * ambiente))
    scene.environmentIntensity = ENTORNO * (oscura ? REFLEJOS_OSCURA : 1) * ambiente
    // El contraluz siempre queda detrás de la moto, mires desde donde mires
    contra.current.position.set(-camera.position.x, 2.2, -camera.position.z)
    contra.current.intensity = oscura ? CONTRALUZ * ambiente : 0
  })

  return (
    <>
      {FOCOS.map((foco) => (
        <Foco key={foco.signo} {...foco} />
      ))}
      <directionalLight ref={contra} color="#dfe6ff" intensity={0} />

      {/* Dos luces suaves para que la moto no se pierda en lo oscuro (empiezan apagadas) */}
      {[
        [-3, 2, -3, '#f2f0ec'],
        [2, 1.5, 4, '#fff4e6'],
      ].map(([x, y, z, color], i) => (
        <directionalLight
          key={color}
          ref={(l) => {
            relleno.current[i] = l
          }}
          position={[x, y, z]}
          color={color}
          intensity={0}
        />
      ))}

      {/* Paneles de luz que la pintura refleja; sin ellos se ve como plástico.
          Su fuerza (ENTORNO) la pone useFrame. */}
      <Environment resolution={256}>
        <color attach="background" args={['#0c0c0c']} />
        <Lightformer position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[6, 1.2, 1]} intensity={6} />
        <Lightformer position={[5, 1.5, 2]} rotation-y={-Math.PI / 2} scale={[1, 4, 1]} color="#fff0dd" intensity={4} />
        <Lightformer
          position={[-5, 1.5, -1]}
          rotation-y={Math.PI / 2}
          scale={[1, 4, 1]}
          color="#e9ecf0"
          intensity={2.2}
        />
        <Lightformer position={[0, 1, -5]} scale={[6, 0.4, 1]} intensity={2} />
        <Lightformer position={[0, 1.5, 5]} rotation-y={Math.PI} scale={[4, 0.4, 1]} intensity={1.5} />
      </Environment>
    </>
  )
}

export default Luces
