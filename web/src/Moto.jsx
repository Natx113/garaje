import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { ALTURA } from './medidas.js'

const ARCHIVO = '/modelos/kawasaki_ninja_zx-6r.glb'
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

// Corrige materiales, ajusta el tamaño y para la moto sobre la plataforma
function prepararModelo(escena) {
  const modelo = escena.clone(true)

  modelo.traverse((objeto) => {
    if (objeto.isMesh) corregirMaterial(objeto)
  })

  const medida = new THREE.Box3().setFromObject(modelo).getSize(new THREE.Vector3())
  modelo.scale.multiplyScalar(LARGO / Math.max(medida.x, medida.z))

  // La centra y deja las llantas justo encima de la plataforma
  const caja = new THREE.Box3().setFromObject(modelo)
  const centro = caja.getCenter(new THREE.Vector3())
  modelo.position.x -= centro.x
  modelo.position.y += ALTURA - caja.min.y
  modelo.position.z -= centro.z

  return modelo
}

function Moto() {
  const { scene } = useGLTF(ARCHIVO)
  const modelo = useMemo(() => prepararModelo(scene), [scene])

  return <primitive object={modelo} />
}

export default Moto
