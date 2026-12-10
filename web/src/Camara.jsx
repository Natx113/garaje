import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { alejar, CENTRO, VISTA_INICIAL } from './medidas.js'
import { SIN_MOVIMIENTO } from './zonas.js'

const DURACION = 1500 // milisegundos que tarda el viaje

// Arranca y termina despacio, rápida a la mitad
const suave = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

// Hace que la cámara viaje a la pieza elegida, o de regreso si no hay ninguna.
// Cuando cambia la moto (a oscuras), regresa directo a la vista inicial.
function Camara({ zona, moto }) {
  const controles = useThree((estado) => estado.controls)
  const camara = useThree((estado) => estado.camera)
  const viaje = useRef(null)
  const anterior = useRef(null)
  const motoAnterior = useRef(moto)

  // Si arrastras con el mouse, el viaje se cancela y mandas tú
  useEffect(() => {
    if (!controles) return
    const cancelar = () => {
      viaje.current = null
    }
    controles.addEventListener('start', cancelar)
    return () => controles.removeEventListener('start', cancelar)
  }, [controles])

  // Cada vez que cambia la pieza o la moto, mueve o prepara el viaje de la cámara
  useEffect(() => {
    if (!controles) return
    const cambioMoto = motoAnterior.current !== moto
    motoAnterior.current = moto
    // Al abrir la página no hay a dónde regresar
    if (!zona && !anterior.current && !cambioMoto) return
    anterior.current = zona

    // En pantallas angostas (celular) la cámara se aleja un poco más
    const lejos = alejar(camara.aspect)
    const objetivo = zona ? zona.centro.clone() : new THREE.Vector3(...CENTRO)
    const posicion = zona
      ? objetivo.clone().addScaledVector(zona.direccion, zona.distancia * lejos)
      : new THREE.Vector3(...VISTA_INICIAL).multiplyScalar(lejos)

    // Al cambiar de moto (a oscuras) o con menos movimiento, regresa directo sin viaje
    if (SIN_MOVIMIENTO || cambioMoto) {
      controles.target.copy(objetivo)
      camara.position.copy(posicion)
      camara.lookAt(objetivo)
      controles.update()
      viaje.current = null
      return
    }

    // Viaja dando la vuelta alrededor del objetivo, no en línea recta
    const desde = new THREE.Spherical().setFromVector3(camara.position.clone().sub(controles.target))
    const hasta = new THREE.Spherical().setFromVector3(posicion.clone().sub(objetivo))
    const diferencia = hasta.theta - desde.theta
    const giro = Math.atan2(Math.sin(diferencia), Math.cos(diferencia)) // por el lado más corto
    viaje.current = {
      inicio: performance.now(),
      desde,
      hasta,
      giro,
      objetivoInicial: controles.target.clone(),
      objetivoFinal: objetivo,
    }
  }, [zona, moto, controles, camara])

  useFrame(() => {
    const v = viaje.current
    if (!v) return
    const t = Math.min((performance.now() - v.inicio) / DURACION, 1)
    const k = suave(t)
    controles.target.lerpVectors(v.objetivoInicial, v.objetivoFinal, k)
    camara.position
      .setFromSphericalCoords(
        THREE.MathUtils.lerp(v.desde.radius, v.hasta.radius, k),
        THREE.MathUtils.lerp(v.desde.phi, v.hasta.phi, k),
        v.desde.theta + v.giro * k,
      )
      .add(controles.target)
    camara.lookAt(controles.target)
    if (t === 1) viaje.current = null
  })

  return null
}

export default Camara
