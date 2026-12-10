// Prepara la escena mientras se ve la barra de carga, para que después no se trabe.
// La primera vez que la tarjeta de video dibuja algo tiene que armar sus "programas" (shaders),
// subir las texturas y crear las sombras y el reflejo. Eso causa las pausas.
// Aquí lo hacemos antes, detrás de la pantalla negra.
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

// lista: la moto ya cargó. encendida: ya se quitó la pantalla negra.
// onPreparada: avisa que ya se puede mostrar la bienvenida.
function Preparar({ lista, encendida, onPreparada }) {
  const { gl, scene, camera, advance, clock } = useThree()

  useEffect(() => {
    if (!lista) return
    let vigente = true // si React quita este efecto antes de terminar, ya no avisa
    // compileAsync arma los programas sin congelar la página (si el navegador lo permite)
    gl.compileAsync(scene, camera).then(() => {
      if (!vigente) return
      advance() // un cuadro de prueba: sube texturas y crea sombras y reflejo
      onPreparada()
    })
    return () => {
      vigente = false
    }
  }, [lista, gl, scene, camera, advance, onPreparada])

  // Al prender, el reloj se pone en cero. Si no, el primer cuadro creería que pasaron
  // varios segundos (los de la bienvenida) y la cámara daría un brinco.
  useEffect(() => {
    if (encendida) clock.getDelta()
  }, [encendida, clock])

  return null
}

export default Preparar
