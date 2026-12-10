// Las motos del garaje. Son modelos 3D encontrados en internet (no son motos propias).
// Por ahora solo hay una; cuando encontremos más, se agregan aquí.
// Solo datos comprobados: no inventar años ni números.
const KAWASAKI = {
  marca: 'Kawasaki',
  nombre: 'Ninja ZX-6R',
  corto: 'ZX-6R', // nombre en el selector de abajo
  linea: 'Modelo 3D de valvetin', // texto chico bajo el nombre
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

// La Kawasaki va repetida 3 veces para probar el selector.
// Cuando haya otra moto, cambia una repetida por sus datos.
export const MOTOS = [KAWASAKI, KAWASAKI, KAWASAKI]
