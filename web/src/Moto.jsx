import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { ALTURA } from './medidas.js'
import { SIN_MOVIMIENTO, ZONAS } from './zonas.js'

const CRISTALES = ['Windshield', 'Headlight Cover', 'Taillight Cover']
const LARGO = 2.3
const CERCA = 0.35 // qué tan cerca de un punto hay que tocar para elegirlo (motos con "puntos")

// Solo para la Kawasaki: el modelo trae todos sus materiales transparentes y las piezas se atraviesan.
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
function prepararModelo(escena, moto) {
  const modelo = escena.clone(true)
  modelo.rotation.y += moto.giro ?? 0
  modelo.updateMatrixWorld(true)
  const mallasDe = ZONAS.map(() => [])
  const delante = []
  const atras = []

  modelo.traverse((objeto) => {
    if (!objeto.isMesh) return
    const pieza = objeto.parent.userData.name ?? objeto.parent.name
    const material = objeto.material.name
    if (moto.delantera(pieza, material)) delante.push(objeto)
    if (moto.trasera(pieza, material)) atras.push(objeto)
    if (moto.puntos) {
      // Sus materiales ya vienen bien; solo falta que haga sombra
      objeto.castShadow = !objeto.material.transparent
      objeto.receiveShadow = !objeto.material.transparent
      return
    }
    const i = ZONAS.findIndex((zona) => zona.es(pieza, material))
    if (i >= 0) mallasDe[i].push(objeto)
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

  // Hacia dónde apunta la moto: de atrás hacia adelante
  const cajaDe = (mallas) => {
    const caja = new THREE.Box3()
    mallas.forEach((malla) => caja.expandByObject(malla))
    return caja
  }
  const frente = new THREE.Vector3(1, 0, 0)
  if (delante.length && atras.length) {
    const delantera = cajaDe(delante).getCenter(new THREE.Vector3())
    const trasera = cajaDe(atras).getCenter(new THREE.Vector3())
    frente.subVectors(delantera, trasera).setY(0).normalize()
  }
  // Las motos con puntos vienen derechas: se redondea al eje, porque sus luces no están justo al centro
  if (moto.puntos) {
    if (Math.abs(frente.x) > Math.abs(frente.z)) frente.set(Math.sign(frente.x), 0, 0)
    else frente.set(0, 0, Math.sign(frente.z))
  }
  const lado = new THREE.Vector3().crossVectors(frente, new THREE.Vector3(0, 1, 0))

  // Medidas de la moto completa, para ubicar los puntos marcados a mano
  const total = new THREE.Box3().setFromObject(modelo)
  const tamano = total.getSize(new THREE.Vector3())

  const zonas = ZONAS.flatMap((zona, i) => {
    const mallas = mallasDe[i]
    const punto = moto.puntos?.[zona.nombre]
    if (!mallas.length && !punto) return []
    let centro
    let mitad // medio ancho de la pieza
    if (punto) {
      centro = total
        .getCenter(new THREE.Vector3())
        .addScaledVector(frente, (0.5 - punto.largo) * Math.max(tamano.x, tamano.z))
        .setY(total.min.y + punto.alto * tamano.y)
      mitad = punto.ancho
    } else {
      const caja = cajaDe(mallas)
      centro = caja.getCenter(new THREE.Vector3())
      mitad = Math.abs(caja.getSize(new THREE.Vector3()).dot(lado)) / 2
    }
    const direccion = new THREE.Vector3()
      .addScaledVector(frente, zona.frente)
      .addScaledVector(lado, zona.lado)
      .setY(zona.altura)
      .normalize()
    return [{
      nombre: zona.nombre,
      mallas,
      centro,
      direccion, // desde dónde la mira la cámara
      distancia: zona.distancia * 1.3,
      lado,
      mitad,
    }]
  })

  return { modelo, zonas }
}

// En las motos con puntos: el punto más cercano a donde tocaste (visto de lado), o -1
function puntoCercano(zonas, toque) {
  const distancias = zonas.map((zona) =>
    toque.clone().sub(zona.centro).projectOnPlane(zona.lado).length(),
  )
  const menor = Math.min(...distancias)
  return menor < CERCA ? distancias.indexOf(menor) : -1
}

function Moto({ moto, indice, activa, onZonas, onElegir, onLista }) {
  const { scene } = useGLTF(moto.archivo)
  const { modelo, zonas } = useMemo(() => prepararModelo(scene, moto), [scene, moto])

  // Avisa a App qué piezas encontró
  useEffect(() => onZonas(zonas), [zonas, onZonas])

  // Avisa a App cuando esta moto ya está montada y lista para dibujarse
  useEffect(() => {
    onLista?.(indice)
  }, [indice, modelo, onLista])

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
    const i = moto.puntos
      ? puntoCercano(zonas, evento.point)
      : zonas.findIndex((zona) => zona.mallas.includes(evento.object))
    if (i >= 0) onElegir(i)
  }

  return <primitive object={modelo} onClick={alTocar} />
}

export default Moto
