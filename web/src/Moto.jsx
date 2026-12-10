import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { ALTURA } from './medidas.js'
import Rodar from './Rodar.jsx'
import { SIN_MOVIMIENTO, ZONAS } from './zonas.js'

// Versión optimizada con gltf-transform: texturas 2048 en WebP, geometría simplificada y comprimida (meshopt).
// 25.6 MB → 3.1 MB. El original (.glb sin "opt") se queda para comparar.
const ARCHIVO = '/modelos/kawasaki_ninja_zx-6r.opt.glb'
const CRISTALES = ['Windshield', 'Headlight Cover', 'Taillight Cover']
const LARGO = 2.3

// El modelo trae todos sus materiales transparentes y las piezas se atraviesan.
// Aquí solo dejamos transparentes los cristales y las calcomanías.
function corregirMaterial(malla) {
  const pieza = malla.parent.userData.name ?? malla.parent.name
  const original = malla.material
  const tipo = original.name

  const material = new THREE.MeshPhysicalMaterial()
  THREE.MeshStandardMaterial.prototype.copy.call(material, original)
  material.defines = { STANDARD: '', PHYSICAL: '' }
  material.emissiveMap = null
  material.emissive.set('#000000')

  const esCristal = CRISTALES.includes(pieza)
  const esCalcomania = tipo === 'Decal'
  material.transparent = esCristal || esCalcomania
  material.depthWrite = !material.transparent

  if (esCalcomania) {
    material.polygonOffset = true
    material.polygonOffsetFactor = -2
  }
  if (esCristal) {
    material.roughness = 0.1
    material.clearcoat = 1
  }
  // Barniz brillante para la pintura
  if (tipo === 'Panels' || esCalcomania) {
    material.clearcoat = 1
    material.clearcoatRoughness = 0.06
  }

  malla.material = material
  // Las piezas sólidas hacen sombra y la reciben
  malla.castShadow = !material.transparent
  malla.receiveShadow = !material.transparent
}

// Corrige materiales, ajusta el tamaño, para la moto sobre la plataforma
// y encuentra las piezas que se pueden tocar
function prepararModelo(escena) {
  const modelo = escena.clone(true)
  const mallasDe = ZONAS.map(() => [])
  const ruedas = { 'Front Wheel': [], 'Rear Wheel': [] }

  modelo.traverse((objeto) => {
    if (!objeto.isMesh) return
    const pieza = objeto.parent.userData.name ?? objeto.parent.name
    const i = ZONAS.findIndex((zona) => zona.es(pieza, objeto.material.name))
    if (i >= 0) mallasDe[i].push(objeto)
    ruedas[pieza]?.push(objeto)
    corregirMaterial(objeto)
  })

  const medida = new THREE.Box3().setFromObject(modelo).getSize(new THREE.Vector3())
  modelo.scale.multiplyScalar(LARGO / Math.max(medida.x, medida.z))

  // La centra y deja las llantas justo encima de la plataforma
  const caja = new THREE.Box3().setFromObject(modelo)
  const centro = caja.getCenter(new THREE.Vector3())
  modelo.position.x -= centro.x
  modelo.position.y += ALTURA - caja.min.y
  modelo.position.z -= centro.z
  modelo.updateMatrixWorld(true)

  // Hacia dónde apunta la moto: de la rueda trasera a la delantera
  const cajaDe = (mallas) => {
    const caja = new THREE.Box3()
    mallas.forEach((malla) => caja.expandByObject(malla))
    return caja
  }
  const frente = new THREE.Vector3(1, 0, 0)
  if (ruedas['Front Wheel'].length && ruedas['Rear Wheel'].length) {
    const delantera = cajaDe(ruedas['Front Wheel']).getCenter(new THREE.Vector3())
    const trasera = cajaDe(ruedas['Rear Wheel']).getCenter(new THREE.Vector3())
    frente.subVectors(delantera, trasera).setY(0).normalize()
  }
  const lado = new THREE.Vector3().crossVectors(frente, new THREE.Vector3(0, 1, 0))

  const zonas = ZONAS.flatMap((zona, i) => {
    const mallas = mallasDe[i]
    if (!mallas.length) return []
    const caja = cajaDe(mallas)
    const direccion = new THREE.Vector3()
      .addScaledVector(frente, zona.frente)
      .addScaledVector(lado, zona.lado)
      .setY(zona.altura)
      .normalize()
    return [{
      nombre: zona.nombre,
      mallas,
      centro: caja.getCenter(new THREE.Vector3()),
      direccion, // desde dónde la mira la cámara
      distancia: zona.distancia * 1.3,
      lado,
      mitad: Math.abs(caja.getSize(new THREE.Vector3()).dot(lado)) / 2, // medio ancho de la pieza
    }]
  })

  // Un eje en el centro de cada rueda, para que giren cuando la moto rueda
  const ejes = Object.values(ruedas)
    .filter((mallas) => mallas.length)
    .map((mallas) => {
      const caja = cajaDe(mallas)
      const eje = new THREE.Group()
      eje.position.copy(modelo.worldToLocal(caja.getCenter(new THREE.Vector3())))
      modelo.add(eje)
      eje.updateMatrixWorld(true)
      mallas.forEach((malla) => eje.attach(malla)) // attach las deja donde estaban
      return { eje, lado, radio: caja.getSize(new THREE.Vector3()).y / 2 }
    })

  return { modelo, zonas, frente, ejes }
}

function Moto({ activa, onZonas, onElegir, cambiando, onSalio, onLlego }) {
  const { scene } = useGLTF(ARCHIVO)
  const { modelo, zonas, frente, ejes } = useMemo(() => prepararModelo(scene), [scene])

  // Avisa a App qué piezas encontró
  useEffect(() => onZonas(zonas), [zonas, onZonas])

  // Al dejar una pieza, se le quita el brillo
  useEffect(() => {
    if (activa === null) return
    const mallas = zonas[activa].mallas
    return () => mallas.forEach((malla) => malla.material.emissive.setScalar(0))
  }, [activa, zonas])

  // La pieza elegida brilla suave, como si respirara
  useFrame(() => {
    if (activa === null) return
    const brillo = SIN_MOVIMIENTO ? 0.012 : 0.012 + Math.sin(performance.now() / 350) * 0.008
    zonas[activa].mallas.forEach((malla) => malla.material.emissive.setScalar(brillo))
  })

  // Clic en una pieza (si arrastraste para girar, no cuenta como clic)
  const alTocar = (evento) => {
    evento.stopPropagation()
    if (evento.delta > 6) return
    const i = zonas.findIndex((zona) => zona.mallas.includes(evento.object))
    if (i >= 0) onElegir(i)
  }

  return (
    <Rodar
      frente={frente}
      ruedas={ejes}
      cambiando={cambiando}
      onSalio={onSalio}
      onLlego={onLlego}
    >
      <primitive object={modelo} onClick={alTocar} />
    </Rodar>
  )
}

export default Moto
