// Texturas dibujadas con código: así no hay que descargar imágenes.
import * as THREE from 'three'

// Números "al azar" que salen iguales en cada visita
let semilla = 7
export const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647

const gris = (v, a = 1) => `rgba(${v},${v},${v},${a})`

// Crea un lienzo cuadrado, dibuja en él y lo convierte en textura
function textura(dibujar, repetir = 1) {
  const lienzo = document.createElement('canvas')
  lienzo.width = lienzo.height = 512
  dibujar(lienzo.getContext('2d'), 512)
  const t = new THREE.CanvasTexture(lienzo)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repetir, repetir)
  t.anisotropy = 8
  return t
}

// Concreto pulido: manchas suaves y grano fino
function concreto(c, n) {
  c.fillStyle = gris(185)
  c.fillRect(0, 0, n, n)
  for (let i = 0; i < 260; i++) {
    const x = azar() * n
    const y = azar() * n
    const r = 10 + azar() * 70
    const mancha = c.createRadialGradient(x, y, 0, x, y, r)
    const tono = azar() > 0.5 ? 255 : 90
    mancha.addColorStop(0, gris(tono, 0.16))
    mancha.addColorStop(1, gris(tono, 0))
    c.fillStyle = mancha
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = gris(azar() > 0.5 ? 255 : 40, 0.25)
    c.fillRect(azar() * n, azar() * n, 1.5, 1.5)
  }
}

// Metal torneado: círculos finos, para la plataforma
function torneado(c, n) {
  c.fillStyle = gris(160)
  c.fillRect(0, 0, n, n)
  for (let r = 2; r < n / 2; r += 1.6) {
    c.strokeStyle = gris(azar() > 0.5 ? 255 : 50, 0.1 + azar() * 0.14)
    c.beginPath()
    c.arc(n / 2, n / 2, r, 0, Math.PI * 2)
    c.stroke()
  }
}

export const texturaConcreto = textura(concreto, 7)
export const texturaTorneado = textura(torneado)
