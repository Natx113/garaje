// Las piezas que se pueden tocar (copiadas de la maqueta).
// es: reconoce la pieza por el nombre de su nodo (n) o por su material (m).
// frente, lado, altura: desde dónde mira la cámara. distancia: qué tan cerca.
// campos: los datos que se mostrarán en el paso 9 (aún sin valores).
export const ZONAS = [
  { nombre: 'Motor', campos: ['Cilindrada', 'Potencia', 'Torque'], es: (n, m) => m === 'Engine', frente: 0.25, lado: 1, altura: 0.15, distancia: 1.9 },
  { nombre: 'Tanque', campos: ['Capacidad', 'Combustible', 'Autonomía'], es: (n) => /^Tank(\.00\d| Head Screw)?$/.test(n), frente: 0.2, lado: 1, altura: 0.9, distancia: 1.4 },
  { nombre: 'Asiento', campos: ['Altura', 'Material', 'Plazas'], es: (n) => /^(Seat|Rear Seat(\.001)?)$/.test(n), frente: -0.5, lado: 1, altura: 1, distancia: 1.4 },
  { nombre: 'Escape', campos: ['Tipo', 'Material', 'Salidas'], es: (n) => /^Exhaust/.test(n), frente: -0.3, lado: 1, altura: 0.2, distancia: 1.6 },
  { nombre: 'Rueda', campos: ['Rin', 'Llanta', 'Freno'], es: (n) => /^(Front Wheel|Front Rim|Brakes|Brakes Too)$/.test(n), frente: 0.45, lado: 1, altura: 0.15, distancia: 1.5 },
  { nombre: 'Faro', campos: ['Tipo', 'Luz de día', 'Potencia'], es: (n) => /^(Headlight.*|Front Lights)$/.test(n), frente: 1, lado: 0.3, altura: 0.25, distancia: 1.2 },
]

// Si la persona pidió menos movimiento en su sistema, todo cambia sin animar
export const SIN_MOVIMIENTO = matchMedia('(prefers-reduced-motion: reduce)').matches
