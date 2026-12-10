// Las motos del garaje. Son modelos 3D encontrados en internet (no son motos propias).
// Para agregar otra, copia un bloque y ponlo en la lista de abajo.
// Solo datos comprobados: no inventar años ni números.
//
// Cómo encuentra la página las piezas de cada moto:
// - Si el modelo trae las piezas con nombre (Kawasaki), se reconocen solas con zonas.js.
// - Si no (Harley, sus piezas están agrupadas por material), se marcan a mano en "puntos".
//
// delantera / trasera: algo que esté adelante y algo que esté atrás, para saber hacia dónde apunta.
// Reciben el nombre de la pieza (n) y el de su material (m).
const KAWASAKI = {
  marca: 'Kawasaki',
  nombre: 'Ninja ZX-6R',
  corto: 'ZX-6R', // nombre en el selector de abajo
  linea: '636 cc · 124 PS', // texto chico bajo el nombre
  // Versión comprimida del modelo (el original está en la carpeta modelos/)
  archivo: '/modelos/kawasaki_ninja_zx-6r.opt.glb',
  delantera: (n) => n === 'Front Wheel',
  trasera: (n) => n === 'Rear Wheel',
  credito: {
    texto: '"Kawasaki ninja ZX-6R" por valvetin',
    enlace: 'https://sketchfab.com/3d-models/kawasaki-ninja-zx-6r-4af2b6840b8045a5af5e8df8a85f04fa',
    licencia: 'CC BY 4.0',
    enlaceLicencia: 'https://creativecommons.org/licenses/by/4.0/',
  },
  // De dónde salen los datos. El modelo 3D no dice su año, por eso se aclara.
  fuente: {
    texto: 'Datos oficiales: Ninja ZX-6R 2027',
    enlace: 'https://kawasaki.com.au/en-au/motorcycle/ninja/supersport/ninja-zx-6r/2027-ninja-zx-6r',
  },
  // Avisos chicos para las piezas que la ficha oficial no describe
  notas: {
    Escape: 'La ficha oficial no trae datos del escape. Aquí va la transmisión.',
  },
  // Datos de cada pieza: [nombre del dato, valor]. El nombre de la pieza debe ser igual al de zonas.js.
  datos: {
    Motor: [
      ['Cilindrada', '636 cc'],
      ['Potencia a 13,000 rpm', '124 PS'],
      ['Con Ram Air', '129 PS'],
      ['Torque a 11,000 rpm', '69 Nm'],
    ],
    Tanque: [
      ['Capacidad', '17 L'],
      ['Peso con tanque lleno', '198 kg'],
      ['Peso en seco', '179 kg'],
    ],
    Asiento: [
      ['Altura del asiento', '830 mm'],
      ['Distancia entre ejes', '1,400 mm'],
      ['Altura sobre el piso', '130 mm'],
    ],
    Escape: [
      ['Caja de cambios', '6 velocidades'],
      ['Transmisión final', 'Cadena'],
    ],
    Rueda: [
      ['Llanta delantera', '120/70 ZR17'],
      ['Llanta trasera', '180/55 ZR17'],
      ['Freno delantero', '2 discos de 310 mm'],
    ],
    Faro: [
      ['Faros', 'LED'],
      ['Direccionales', 'LED'],
    ],
  },
}

const HARLEY = {
  marca: 'Harley-Davidson',
  nombre: 'Road King Special',
  corto: 'Road King',
  linea: '1,868 cc · 95 HP',
  archivo: '/modelos/harley_road_king.opt.glb',
  oscura: true, // es negra: necesita luz extra
  giro: Math.PI, // viene de espaldas: media vuelta
  delantera: (n, m) => m === 'vehiclelights128__FR', // luces de adelante
  trasera: (n, m) => m === 'vehiclelights128__RR', // luces de atrás
  // Dónde está cada pieza:
  // largo: 0 = punta de adelante, 1 = punta de atrás. alto: 0 = piso, 1 = lo más alto.
  // ancho: cuánto sale el número hacia el costado (en metros).
  puntos: {
    Motor: { largo: 0.43, alto: 0.32, ancho: 0.25 },
    Tanque: { largo: 0.43, alto: 0.64, ancho: 0.18 },
    Asiento: { largo: 0.6, alto: 0.55, ancho: 0.18 },
    Escape: { largo: 0.73, alto: 0.19, ancho: 0.3 },
    Rueda: { largo: 0.15, alto: 0.22, ancho: 0.12 },
    Faro: { largo: 0.17, alto: 0.7, ancho: 0.03 },
  },
  credito: {
    texto: '"Harley-Davidson FLHRXS Road King Special" por everhard',
    enlace: 'https://sketchfab.com/3d-models/harley-davidson-flhrxs-road-king-special-881433de7df245b3bc435360bb5006a9',
    licencia: 'CC BY 4.0',
    enlaceLicencia: 'https://creativecommons.org/licenses/by/4.0/',
  },
  // El modelo 3D no dice su año, por eso se aclara. Copia de los datos: docs/ficha-harley.md
  fuente: {
    texto: 'Datos oficiales: Road King Special 2025',
    enlace: 'https://h-dmediakit.com/epapi-get/pdf/bikepages/specs/2025/flhrxs/specifications_flhrxs_us.pdf',
  },
  notas: {},
  datos: {
    Motor: [
      ['Motor', 'Milwaukee-Eight 114'],
      ['Cilindrada', '1,868 cc'],
      ['Potencia a 5,020 rpm', '95 HP'],
      ['Torque a 2,750 rpm', '165 Nm'],
    ],
    Tanque: [
      ['Capacidad', '22.7 L'],
      ['Peso listo para rodar', '366 kg'],
      ['Peso de fábrica', '351 kg'],
    ],
    Asiento: [
      ['Altura del asiento', '695 mm'],
      ['Distancia entre ejes', '1,625 mm'],
      ['Altura sobre el piso', '125 mm'],
    ],
    Escape: [
      ['Escape', 'Doble 2-1-2, negro'],
      ['Caja de cambios', '6 velocidades'],
      ['Transmisión final', 'Correa'],
    ],
    Rueda: [
      ['Llanta delantera', '130/60 B19'],
      ['Llanta trasera', '180/55 B18'],
      ['Freno delantero', '2 discos de 300 mm'],
    ],
    Faro: [
      ['Faro', 'LED'],
      ['Luz baja', '34 W'],
      ['Luz alta', '37 W'],
    ],
  },
}

export const MOTOS = [KAWASAKI, HARLEY]
