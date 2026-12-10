// Piezas sencillas para armar el taller y el "pegamento" que las une.
import { useLayoutEffect, useRef, useState } from 'react'
import { extend } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Le enseña a React Three Fiber la caja con orillas redondeadas: <roundedBoxGeometry />
extend({ RoundedBoxGeometry })

// Caja con las orillas redondeadas para que atrapen la luz
export function Caja({ m, tam: [ancho, alto, fondo], borde = 0.012, ...resto }) {
  const curva = Math.min(borde, ancho / 3, alto / 3, fondo / 3)
  return (
    <mesh material={m} {...resto}>
      <roundedBoxGeometry args={[ancho, alto, fondo, 2, curva]} />
    </mesh>
  )
}

// Cilindro parado (gíralo con rotation para acostarlo)
export function Cilindro({ m, radio, alto, ...resto }) {
  return (
    <mesh material={m} {...resto}>
      <cylinderGeometry args={[radio, radio, alto, 32]} />
    </mesh>
  )
}

// Dona: llantas, aros y argollas. "arco" menor a una vuelta la deja abierta
export function Aro({ m, radio, grosor, arco = Math.PI * 2, ...resto }) {
  return (
    <mesh material={m} {...resto}>
      <torusGeometry args={[radio, grosor, 16, 56, arco]} />
    </mesh>
  )
}

// Une todas las piezas que lleva dentro y que usan el mismo material.
// La tarjeta de video dibuja por "llamadas": 300 piezas sueltas = 300 llamadas;
// unidas por material quedan unas 8. Por eso va mucho más rápido.
// "capa": en qué capa quedan las piezas unidas (0 si no se dice)
export function Fusionar({ children, capa = 0, ...resto }) {
  const molde = useRef()
  const [unidas, setUnidas] = useState(null)

  // Se ejecuta una vez, justo después de armar las piezas y antes de dibujarlas
  useLayoutEffect(() => {
    const raiz = molde.current
    raiz.updateMatrixWorld(true)
    const inversa = raiz.matrixWorld.clone().invert()
    const porMaterial = new Map()

    raiz.traverse((pieza) => {
      if (!pieza.isMesh) return
      // Copia la forma ya movida y girada a su lugar
      const forma = pieza.geometry.clone()
      forma.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inversa, pieza.matrixWorld))
      if (!porMaterial.has(pieza.material)) porMaterial.set(pieza.material, [])
      porMaterial.get(pieza.material).push(forma)
    })

    const resultado = [...porMaterial].map(([material, formas]) => {
      // Para unirlas, todas deben venir en el mismo formato
      const mezcladas = formas.some((f) => !f.index)
      const listas = mezcladas ? formas.map((f) => (f.index ? f.toNonIndexed() : f)) : formas
      return { material, geometria: mergeGeometries(listas) }
    })
    setUnidas(resultado)
    return () => resultado.forEach(({ geometria }) => geometria.dispose())
  }, [])

  return (
    <group {...resto}>
      {unidas ? (
        unidas.map(({ material, geometria }) => (
          <mesh key={geometria.uuid} geometry={geometria} material={material} layers={capa} receiveShadow />
        ))
      ) : (
        // Las piezas sueltas solo existen un instante: sirven de molde y luego se quitan
        <group ref={molde} visible={false}>
          {children}
        </group>
      )}
    </group>
  )
}
