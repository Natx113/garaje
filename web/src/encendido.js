// Encendido de las luces al entrar (igual que en la maqueta).
// Solo guarda la hora en que empezó. Las luces lo leen en cada cuadro con niveles(),
// así React no tiene que volver a dibujar la página mientras suben.
import { MathUtils } from 'three'
import { SIN_MOVIMIENTO } from './zonas.js'

const ENCENDIDO = { inicio: null } // null = todavía apagado
const CAMBIO = { fase: null, inicio: 0 } // null | 'apagando' | 'reencendiendo'

export const TIEMPO_APAGADO = 250
export const TIEMPO_OSCURO = 250
export const TIEMPO_REENCENDIDO = 500

// Las luces arrancan con un titubeo, como en un taller de verdad
const arranque = (t) => (t <= 0 ? 0 : t < 0.12 ? 0.5 : t < 0.24 ? 0.12 : Math.min(0.12 + (t - 0.24) * 2.2, 1))

// Al cambiar de moto, las luces vuelven con un solo titubeo más corto (0.5 s)
const arranqueCorto = (t) =>
  t <= 0 ? 0 : t < 0.08 ? 0.45 : t < 0.16 ? 0.1 : Math.min(0.1 + ((t - 0.16) / 0.34) * 0.9, 1)

// Empieza el encendido. Si se saltó, empieza casi al final; sin movimiento, ya terminado.
export function encender(saltada) {
  if (ENCENDIDO.inicio !== null) return
  const adelanto = SIN_MOVIMIENTO ? 10000 : saltada ? 2200 : 0
  ENCENDIDO.inicio = performance.now() - adelanto
}

// Apaga todas las luces rápido para cambiar de moto a oscuras
export function apagar() {
  if (SIN_MOVIMIENTO) return
  CAMBIO.fase = 'apagando'
  CAMBIO.inicio = performance.now()
}

// Vuelve a encender las luces con el titubeo corto cuando la moto nueva ya está lista
export function reencender() {
  if (SIN_MOVIMIENTO) return
  CAMBIO.fase = 'reencendiendo'
  CAMBIO.inicio = performance.now()
}

// Qué tan prendidas van las luces: 0 apagadas, 1 encendidas.
// focos: las dos luces sobre la moto. ambiente: el resto del taller y los reflejos.
export function niveles() {
  if (ENCENDIDO.inicio === null) return { focos: 0, ambiente: 0 }
  const tInicio = (performance.now() - ENCENDIDO.inicio) / 1000
  const base = { focos: arranque(tInicio - 0.1), ambiente: MathUtils.smoothstep(tInicio, 0.3, 1.3) }

  if (CAMBIO.fase === 'apagando') {
    const t = (performance.now() - CAMBIO.inicio) / 1000
    const k = 1 - MathUtils.smoothstep(t, 0, TIEMPO_APAGADO / 1000)
    return { focos: base.focos * k, ambiente: base.ambiente * k }
  }

  if (CAMBIO.fase === 'reencendiendo') {
    const t = (performance.now() - CAMBIO.inicio) / 1000
    return { focos: arranqueCorto(t), ambiente: MathUtils.smoothstep(t, 0.15, TIEMPO_REENCENDIDO / 1000) }
  }

  return base
}
