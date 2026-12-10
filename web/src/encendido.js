// Encendido de las luces al entrar (igual que en la maqueta).
// Solo guarda la hora en que empezó. Las luces lo leen en cada cuadro con niveles(),
// así React no tiene que volver a dibujar la página mientras suben.
import { MathUtils } from 'three'
import { SIN_MOVIMIENTO } from './zonas.js'

const ENCENDIDO = { inicio: null } // null = todavía apagado

// Las luces arrancan con un titubeo, como en un taller de verdad
const arranque = (t) => (t <= 0 ? 0 : t < 0.12 ? 0.5 : t < 0.24 ? 0.12 : Math.min(0.12 + (t - 0.24) * 2.2, 1))

// Empieza el encendido. Si se saltó, empieza casi al final; sin movimiento, ya terminado.
export function encender(saltada) {
  if (ENCENDIDO.inicio !== null) return
  const adelanto = SIN_MOVIMIENTO ? 10000 : saltada ? 2200 : 0
  ENCENDIDO.inicio = performance.now() - adelanto
}

// Qué tan prendidas van las luces: 0 apagadas, 1 encendidas.
// focos: las dos luces sobre la moto. ambiente: el resto del taller y los reflejos.
export function niveles() {
  if (ENCENDIDO.inicio === null) return { focos: 0, ambiente: 0 }
  const t = (performance.now() - ENCENDIDO.inicio) / 1000
  return { focos: arranque(t - 0.4), ambiente: MathUtils.smoothstep(t, 1.2, 2.8) }
}
