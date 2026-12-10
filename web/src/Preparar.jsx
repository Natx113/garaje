// Prepara la escena mientras se ve la barra de carga, para que después no se trabe.
// La primera vez que la tarjeta de video dibuja algo tiene que armar sus "programas" (shaders),
// subir las texturas y crear las sombras y el reflejo. Eso causa las pausas.
// Aquí lo hacemos antes, detrás de la pantalla negra.
// También mide cuánto tarda un cuadro: si la computadora va justa, pide el modo ligero
// desde antes, para no cambiarlo a media visita (cambiarlo da un tirón).
import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'

const LIMITE = 20 // milisegundos por cuadro; más que esto = menos de 50 cuadros por segundo

// Dibuja 3 cuadros y da cuánto tardó el de en medio.
// readPixels obliga a esperar a que la tarjeta de video termine, así medimos su tiempo real.
function medirCuadro(gl, advance) {
  const contexto = gl.getContext()
  const pixel = new Uint8Array(4)
  const esperar = () => contexto.readPixels(0, 0, 1, 1, contexto.RGBA, contexto.UNSIGNED_BYTE, pixel)
  const tiempos = []
  for (let i = 0; i < 3; i++) {
    esperar()
    const inicio = performance.now()
    advance()
    esperar()
    tiempos.push(performance.now() - inicio)
  }
  return tiempos.sort((a, b) => a - b)[1]
}

// lista: la moto ya cargó. medir: true = revisar si hace falta el modo ligero.
// encendida: ya se quitó la pantalla negra.
// onLigero: pide el modo ligero. onPreparada: avisa que ya se puede mostrar la bienvenida.
function Preparar({ lista, medir, encendida, onLigero, onPreparada }) {
  const { gl, scene, camera, advance, clock } = useThree()
  const hecho = useRef(false)

  useEffect(() => {
    if (!lista || hecho.current) return
    let vigente = true // si React quita este efecto antes de terminar, ya no sigue
    // compileAsync arma los programas sin congelar la página (si el navegador lo permite)
    gl.compileAsync(scene, camera).then(() => {
      if (!vigente) return
      advance() // un cuadro de prueba: sube texturas y crea sombras y reflejo
      // Si va lenta, se activa el modo ligero y este efecto vuelve a correr para prepararlo
      if (medir && medirCuadro(gl, advance) > LIMITE) return onLigero()
      hecho.current = true
      onPreparada()
    })
    return () => {
      vigente = false
    }
  }, [lista, medir, gl, scene, camera, advance, onLigero, onPreparada])

  // Al prender, el reloj se pone en cero. Si no, el primer cuadro creería que pasaron
  // varios segundos (los de la bienvenida) y la cámara daría un brinco.
  useEffect(() => {
    if (encendida) clock.getDelta()
  }, [encendida, clock])

  return null
}

export default Preparar
