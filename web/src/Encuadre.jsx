import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { esCelular } from './medidas.js'
import { SIN_MOVIMIENTO } from './zonas.js'

// Corre la imagen para que la moto no quede debajo del texto (igual que la maqueta).
// En computadora la mueve a los lados; en celular, arriba o abajo.
function Encuadre({ detalle, viendoPieza }) {
  const desfase = useRef({ x: 0, y: 0 })

  useFrame(({ camera, size }) => {
    let x = 0
    let y = 0
    // Números positivos mueven la moto a la izquierda (x) o hacia arriba (y)
    if (esCelular(size.width)) y = viendoPieza ? 0.22 : detalle ? 0 : -0.06
    else x = viendoPieza ? 0.16 : detalle ? 0 : -0.12

    // Se acerca poco a poco, para que no brinque
    const paso = SIN_MOVIMIENTO ? 1 : 0.06
    const d = desfase.current
    d.x += (x - d.x) * paso
    d.y += (y - d.y) * paso

    const { width, height } = size
    camera.setViewOffset(width, height, d.x * width, d.y * height, width, height)
  })

  return null
}

export default Encuadre
