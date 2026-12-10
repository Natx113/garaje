// Materiales del taller. Se crean una sola vez y todas las piezas los comparten:
// así la computadora prepara 8 materiales y no cientos.
import * as THREE from 'three'
import { texturaCepillado, texturaConcreto, texturaPerforado } from './texturas.js'

// "fuerza" = cuánto refleja el estudio de luz (Environment). Es lo que hace que un metal no parezca plástico.
// Todos son "Standard": el "Physical" (con barniz) cuesta más y en el taller no se nota.
function material(opciones, fuerza = 0.25) {
  return new THREE.MeshStandardMaterial({ envMapIntensity: fuerza, ...opciones })
}

export const lamina = material({
  color: 0x25272a,
  metalness: 0.85,
  roughness: 0.62,
  roughnessMap: texturaCepillado,
  bumpMap: texturaCepillado,
  bumpScale: 0.4,
})
export const acero = material({ color: 0x73767b, metalness: 1, roughness: 0.45, roughnessMap: texturaCepillado }, 0.35)
export const cromo = material({ color: 0xc9ccd1, metalness: 1, roughness: 0.22 }, 0.55)
// La maqueta les ponía barniz (clearcoat), pero en el taller casi no se nota y costaba ~6 ms por cuadro.
// En su lugar, un poco menos de aspereza para que brillen parecido.
export const pintura = material({ color: 0x0b0b0c, metalness: 0.5, roughness: 0.26 }, 0.4)
export const guinda = material({ color: 0x2a0708, metalness: 0.6, roughness: 0.24 }, 0.45)
export const hule = material({ color: 0x0a0a0a, metalness: 0, roughness: 0.92 }, 0.08)
export const cuero = material(
  { color: 0x24160d, metalness: 0, roughness: 0.55, bumpMap: texturaConcreto, bumpScale: 1.2 },
  0.15,
)
export const perfo = material({ color: 0x1b1c1e, metalness: 0.8, roughness: 0.5, map: texturaPerforado })
