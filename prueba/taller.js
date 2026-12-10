// El taller: piso, plataforma, paredes, herramientas y las luces sobre la moto.
// Las texturas se dibujan aquí mismo, así no hay que descargar imágenes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const RADIO = 7; // distancia del centro a cada pared
// Capa 1: el escenario. La moto está en la capa 0, la única que se refleja
const ESCENARIO = 1;

// ---------- Texturas fotográficas (Poly Haven, licencia CC0: uso libre) ----------
// Si no hay internet, se quedan las texturas dibujadas
function ponerFoto(material, nombre, repetir, ajustes) {
  const cargador = new THREE.TextureLoader();
  const base = `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/${nombre}/${nombre}_`;
  Promise.all(['diff', 'nor_gl', 'rough'].map(tipo => cargador.loadAsync(`${base}${tipo}_1k.jpg`)))
    .then(([color, relieve, aspereza]) => {
      for (const t of [color, relieve, aspereza]) {
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(repetir, repetir);
        t.anisotropy = 8;
      }
      color.colorSpace = THREE.SRGBColorSpace;
      Object.assign(material, { map: color, normalMap: relieve, roughnessMap: aspereza, bumpMap: null });
      material.color.set(ajustes.color);
      material.roughness = ajustes.roughness;
      material.metalness = ajustes.metalness;
      material.needsUpdate = true;
    })
    .catch(() => console.warn('No cargó la textura', nombre));
}

// Une las piezas del mismo material: se dibuja mucho más rápido
function fusionar(grupo) {
  const porMaterial = new Map();
  for (const m of [...grupo.children]) {
    if (!m.isMesh || m.isInstancedMesh || Array.isArray(m.material)) continue;
    m.updateMatrix();
    const forma = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    forma.applyMatrix4(m.matrix);
    if (!porMaterial.has(m.material)) porMaterial.set(m.material, []);
    porMaterial.get(m.material).push(forma);
    grupo.remove(m);
    m.geometry.dispose();
  }
  porMaterial.forEach((formas, material) => {
    const unida = new THREE.Mesh(mergeGeometries(formas), material);
    unida.receiveShadow = true;
    grupo.add(unida);
  });
}

// ---------- Texturas ----------
// Números "al azar" que salen iguales en cada visita
let semilla = 7;
const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

function textura(dibujar, repetirX = 1, repetirY = repetirX) {
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = 512;
  dibujar(lienzo.getContext('2d'), 512);
  const t = new THREE.CanvasTexture(lienzo);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repetirX, repetirY);
  t.anisotropy = 8;
  return t;
}

const gris = (v, a = 1) => `rgba(${v},${v},${v},${a})`;

// Concreto pulido: manchas suaves y grano fino
function concreto(c, n) {
  c.fillStyle = gris(185);
  c.fillRect(0, 0, n, n);
  for (let i = 0; i < 260; i++) {
    const x = azar() * n, y = azar() * n, r = 10 + azar() * 70;
    const mancha = c.createRadialGradient(x, y, 0, x, y, r);
    const tono = azar() > 0.5 ? 255 : 90;
    mancha.addColorStop(0, gris(tono, 0.16));
    mancha.addColorStop(1, gris(tono, 0));
    c.fillStyle = mancha;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = gris(azar() > 0.5 ? 255 : 40, 0.25);
    c.fillRect(azar() * n, azar() * n, 1.5, 1.5);
  }
}

// Metal cepillado: rayitas horizontales
function cepillado(c, n) {
  c.fillStyle = gris(165);
  c.fillRect(0, 0, n, n);
  for (let i = 0; i < 2600; i++) {
    c.fillStyle = gris(azar() > 0.5 ? 255 : 60, 0.12);
    c.fillRect(azar() * n - 100, azar() * n, 60 + azar() * 260, 1);
  }
}

// Metal torneado: círculos finos, para la plataforma
function torneado(c, n) {
  c.fillStyle = gris(160);
  c.fillRect(0, 0, n, n);
  for (let r = 2; r < n / 2; r += 1.6) {
    c.strokeStyle = gris(azar() > 0.5 ? 255 : 50, 0.1 + azar() * 0.14);
    c.beginPath();
    c.arc(n / 2, n / 2, r, 0, Math.PI * 2);
    c.stroke();
  }
}

// Lámina perforada del tablero
function perforado(c, n) {
  c.fillStyle = gris(255);
  c.fillRect(0, 0, n, n);
  c.fillStyle = gris(20);
  for (let x = 16; x < n; x += 32) {
    for (let y = 16; y < n; y += 32) {
      c.beginPath();
      c.arc(x, y, 5, 0, Math.PI * 2);
      c.fill();
    }
  }
}

export function crearTaller(escena, reflejo, ALTURA) {
  const materiales = [];
  // reflejo: cuánto refleja el estudio. Es lo que hace que un metal no parezca plástico
  const mat = (opciones, fuerza = 0.25) => {
    // El material "Physical" (con barniz) cuesta más, así que solo se usa si hace falta
    const Tipo = opciones.clearcoat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
    const m = new Tipo({ envMap: reflejo, envMapIntensity: fuerza, ...opciones });
    m.userData.fuerza = fuerza;
    materiales.push(m);
    return m;
  };

  const grano = textura(concreto, 7);
  const rayas = textura(cepillado, 2);
  const lamina = mat({ color: 0x25272a, metalness: 0.85, roughness: 0.62, roughnessMap: rayas, bumpMap: rayas, bumpScale: 0.4 });
  const acero = mat({ color: 0x73767b, metalness: 1, roughness: 0.45, roughnessMap: rayas }, 0.35);
  const cromo = mat({ color: 0xc9ccd1, metalness: 1, roughness: 0.22 }, 0.55);
  const pintura = mat({ color: 0x0b0b0c, metalness: 0.5, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.15 }, 0.4);
  const guinda = mat({ color: 0x2a0708, metalness: 0.6, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }, 0.45);
  const hule = mat({ color: 0x0a0a0a, metalness: 0, roughness: 0.92 }, 0.08);
  const cuero = mat({ color: 0x24160d, metalness: 0, roughness: 0.55, bumpMap: grano, bumpScale: 1.2 }, 0.15);
  const perfo = mat({ color: 0x1b1c1e, metalness: 0.8, roughness: 0.5, map: textura(perforado, 9, 4) });

  ponerFoto(lamina, 'metal_plate', 1, { color: 0x55585d, roughness: 0.95, metalness: 0.75 });

  // Piezas reutilizables, con las orillas redondeadas para que atrapen la luz
  const poner = (grupo, geometria, material, x, y, z) => {
    const m = new THREE.Mesh(geometria, material);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    grupo.add(m);
    return m;
  };
  const caja = (g, material, ancho, alto, fondo, x, y, z, borde = 0.012) =>
    poner(g, new RoundedBoxGeometry(ancho, alto, fondo, 2, Math.min(borde, ancho / 3, alto / 3, fondo / 3)), material, x, y, z);
  const cilindro = (g, material, radio, alto, x, y, z) =>
    poner(g, new THREE.CylinderGeometry(radio, radio, alto, 32), material, x, y, z);
  const aro = (g, material, radio, grosor, x, y, z) =>
    poner(g, new THREE.TorusGeometry(radio, grosor, 16, 56), material, x, y, z);

  // Llave de boca y estrías
  function llave(g, largo, x, y, z) {
    caja(g, cromo, 0.028, largo, 0.014, x, y, z);
    aro(g, cromo, 0.036, 0.012, x, y - largo / 2 - 0.03, z);
    const boca = poner(g, new THREE.TorusGeometry(0.036, 0.013, 12, 32, Math.PI * 1.5), cromo, x, y + largo / 2 + 0.03, z);
    boca.rotation.z = Math.PI * 0.75;
  }

  // Llanta con su rin de rayos
  function llanta(g, x, y, z) {
    aro(g, hule, 0.36, 0.095, x, y, z);
    for (const s of [0.3, 0.42]) aro(g, hule, s, 0.012, x, y, z + 0.08);
    aro(g, cromo, 0.25, 0.018, x, y, z);
    aro(g, pintura, 0.22, 0.025, x, y, z);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      caja(g, pintura, 0.035, 0.22, 0.03, x - Math.sin(a) * 0.11, y + Math.cos(a) * 0.11, z).rotation.z = a;
    }
    cilindro(g, cromo, 0.05, 0.09, x, y, z).rotation.x = Math.PI / 2;
  }

  // 1) Tablero de herramientas con banco de trabajo
  function tablero(g) {
    caja(g, perfo, 3.1, 1.35, 0.05, 0, 1.78, 0.12);
    for (const y of [1.08, 2.48]) caja(g, acero, 3.2, 0.04, 0.09, 0, y, 0.13);
    for (let i = 0; i < 8; i++) llave(g, 0.56 - i * 0.042, -1.35 + i * 0.15, 1.88, 0.18);
    for (const [x, largo] of [[0.1, 0.5], [0.32, 0.42]]) {
      caja(g, cuero, 0.045, largo, 0.04, x, 1.8, 0.18, 0.02);
      caja(g, acero, 0.2, 0.075, 0.065, x, 1.8 + largo / 2 + 0.02, 0.19);
    }
    // Destornilladores
    for (let i = 0; i < 6; i++) {
      const x = 0.58 + i * 0.1;
      cilindro(g, i % 3 ? pintura : guinda, 0.022, 0.14, x, 2.06, 0.18);
      cilindro(g, cromo, 0.007, 0.24, x, 1.87, 0.18);
    }
    aro(g, hule, 0.2, 0.025, 1.28, 1.42, 0.17);
    aro(g, hule, 0.17, 0.022, 1.28, 1.42, 0.19);
    // Banco
    caja(g, acero, 3.3, 0.07, 0.78, 0, 0.92, 0.5);
    for (const x of [-1.55, 1.55]) caja(g, pintura, 0.08, 0.9, 0.68, x, 0.45, 0.5);
    caja(g, pintura, 1.2, 0.66, 0.64, 0.7, 0.52, 0.5, 0.025);
    for (let i = 0; i < 4; i++) caja(g, cromo, 1.0, 0.018, 0.025, 0.7, 0.32 + i * 0.15, 0.835);
    caja(g, guinda, 0.46, 0.2, 0.28, -0.95, 1.06, 0.48, 0.035);
    caja(g, cromo, 0.2, 0.02, 0.03, -0.95, 1.19, 0.48);
    for (const [x, alto] of [[0.55, 0.26], [0.72, 0.2], [0.86, 0.3]]) {
      cilindro(g, cromo, 0.05, alto, x, 0.955 + alto / 2, 0.4);
      cilindro(g, pintura, 0.052, alto * 0.5, x, 0.955 + alto / 2, 0.4);
    }
  }

  // 2) Estantería de acero con maletas y botes
  function estantes(g) {
    for (const x of [-1.45, 0, 1.45]) {
      for (const z of [0.14, 0.66]) caja(g, pintura, 0.05, 2.5, 0.05, x, 1.25, z);
    }
    for (const y of [0.35, 1.05, 1.75, 2.45]) {
      caja(g, acero, 2.95, 0.035, 0.56, 0, y, 0.4);
      caja(g, pintura, 2.95, 0.05, 0.02, 0, y - 0.02, 0.69);
    }
    const maleta = (material, ancho, alto, x, y) => {
      caja(g, material, ancho, alto, 0.42, x, y + alto / 2, 0.4, 0.035);
      caja(g, acero, ancho + 0.01, 0.015, 0.43, x, y + alto * 0.65, 0.4);
      caja(g, cromo, ancho * 0.28, 0.03, 0.03, x, y + alto * 0.45, 0.62);
    };
    maleta(lamina, 0.75, 0.42, -0.95, 0.37);
    maleta(pintura, 0.55, 0.3, -0.2, 0.37);
    maleta(guinda, 0.62, 0.3, 0.85, 1.07);
    maleta(pintura, 0.5, 0.4, -0.9, 1.07);
    maleta(lamina, 0.8, 0.26, 0.7, 0.37);
    for (let i = 0; i < 6; i++) {
      const x = -1.2 + i * 0.21;
      cilindro(g, i % 2 ? cromo : pintura, 0.075, 0.26, x, 1.9, 0.4);
      cilindro(g, acero, 0.04, 0.04, x, 2.05, 0.4);
    }
    llanta(g, 0.85, 2.2, 0.4);
  }

  // 3) Llantas colgadas en un soporte
  function llantas(g) {
    caja(g, acero, 3.2, 0.06, 0.1, 0, 2.28, 0.16);
    for (const x of [-1.05, 0, 1.05]) {
      caja(g, cromo, 0.04, 0.3, 0.05, x, 2.12, 0.2);
      llanta(g, x, 1.68, 0.24);
    }
    // Tambos de metal
    for (const [x, z, m] of [[-1.1, 0.55, pintura], [-0.4, 0.48, guinda]]) {
      cilindro(g, m, 0.31, 0.95, x, 0.48, z);
      for (const y of [0.03, 0.3, 0.66, 0.95]) aro(g, acero, 0.315, 0.014, x, y, z).rotation.x = Math.PI / 2;
    }
  }

  // 4) Gabinete de herramientas con un casco encima
  function gabinete(g) {
    caja(g, pintura, 2, 1.15, 0.62, 0, 0.7, 0.48, 0.04);
    caja(g, acero, 2.08, 0.05, 0.68, 0, 1.3, 0.48);
    for (let fila = 0; fila < 5; fila++) {
      for (const x of [-0.49, 0.49]) {
        const y = 0.28 + fila * 0.21;
        caja(g, pintura, 0.92, 0.18, 0.03, x, y, 0.8);
        caja(g, cromo, 0.76, 0.02, 0.025, x, y + 0.055, 0.83);
      }
    }
    for (const x of [-0.85, 0.85]) cilindro(g, hule, 0.07, 0.09, x, 0.07, 0.7).rotation.z = Math.PI / 2;
    const casco = poner(g, new THREE.SphereGeometry(0.2, 48, 32), pintura, -0.5, 1.52, 0.5);
    casco.scale.set(1, 0.93, 1.1);
    poner(g, new THREE.SphereGeometry(0.202, 48, 16, Math.PI * 0.15, Math.PI * 0.7, Math.PI * 0.34, Math.PI * 0.22), cromo, -0.5, 1.52, 0.5).scale.set(1, 0.93, 1.1);
    for (let i = 0; i < 3; i++) cilindro(g, i === 1 ? guinda : cromo, 0.06, 0.28, 0.25 + i * 0.19, 1.47, 0.45);
    // Cuadro con marco
    caja(g, acero, 1.5, 0.75, 0.04, 0, 2.15, 0.12);
    caja(g, pintura, 1.42, 0.67, 0.02, 0, 2.15, 0.15);
  }

  const decorados = [tablero, estantes, llantas, gabinete, tablero, estantes, llantas, gabinete];
  const anguloFondo = Math.atan2(3.4, 3.2) + Math.PI; // detrás de la vista inicial
  const ancho = 2 * RADIO * Math.tan(Math.PI / 8);
  const muros = [];
  const luces = [];

  // Remaches: uno solo, copiado muchas veces
  const remache = new THREE.SphereGeometry(0.016, 10, 6);

  decorados.forEach((decorar, i) => {
    const angulo = anguloFondo + i * Math.PI / 4;
    const hacia = new THREE.Vector3(Math.sin(angulo), 0, Math.cos(angulo));
    const g = new THREE.Group();
    g.position.copy(hacia).multiplyScalar(RADIO);
    g.rotation.y = angulo + Math.PI;

    poner(g, new THREE.PlaneGeometry(ancho, 5), hule, 0, 2.5, -0.04);
    // Placas de metal con juntas y remaches
    const anchoPlaca = ancho / 4;
    const puntos = new THREE.InstancedMesh(remache, acero, 64);
    const molde = new THREE.Object3D();
    let n = 0;
    for (let c = 0; c < 4; c++) {
      const x = -ancho / 2 + anchoPlaca * (c + 0.5);
      for (let f = 0; f < 4; f++) {
        const y = 0.62 + f * 1.2;
        caja(g, lamina, anchoPlaca - 0.025, 1.175, 0.05, x, y, 0, 0.018);
        for (const dx of [-1, 1]) {
          for (const dy of [-1, 1]) {
            molde.position.set(x + dx * (anchoPlaca / 2 - 0.09), y + dy * 0.5, 0.028);
            molde.updateMatrix();
            puntos.setMatrixAt(n++, molde.matrix);
          }
        }
      }
    }
    g.add(puntos);
    // Columna de acero, tuberías y zócalo
    caja(g, pintura, 0.24, 5, 0.1, ancho / 2, 2.5, 0.07);
    for (const dx of [-0.13, 0.13]) caja(g, acero, 0.025, 5, 0.16, ancho / 2 + dx, 2.5, 0.09);
    for (const [y, r, m] of [[2.82, 0.032, acero], [2.93, 0.018, cromo]]) {
      cilindro(g, m, r, ancho, 0, y, 0.16).rotation.z = Math.PI / 2;
      for (const x of [-1.9, 0, 1.9]) caja(g, pintura, 0.05, r * 2.6, 0.16, x, y, 0.09);
    }
    caja(g, pintura, ancho, 0.16, 0.09, 0, 0.08, 0.06);
    decorar(g);

    // Luz cálida que baña la pared (sin foco a la vista)
    if ([0, 3, 5].includes(i)) {
      const luz = new THREE.PointLight(0xffd2a0, 0, 5.5, 1.5);
      luz.position.copy(hacia).multiplyScalar(RADIO - 1.3);
      luz.position.y = 2.7;
      escena.add(luz);
      luces.push(luz);
    }
    fusionar(g);
    g.traverse(o => o.layers.set(ESCENARIO));
    escena.add(g);
    muros.push({ g, hacia });
  });

  // ---------- Piso de concreto pulido ----------
  const base = new THREE.Group(); // piso y plataforma
  const concretoPiso = mat({ color: 0x161514, metalness: 0.15, roughness: 0.72, map: grano, roughnessMap: grano, bumpMap: grano, bumpScale: 0.6 }, 0.12);
  ponerFoto(concretoPiso, 'concrete_floor_02', 8, { color: 0x3d3b39, roughness: 0.85, metalness: 0.1 });
  const piso = poner(base, new THREE.CircleGeometry(12, 96), concretoPiso, 0, 0, 0);
  piso.rotation.x = -Math.PI / 2;
  // Líneas marcadas en el piso alrededor de la plataforma
  for (const r of [2.05, 2.11]) {
    const linea = poner(base, new THREE.RingGeometry(r, r + 0.012, 160), acero, 0, 0.003, 0);
    linea.rotation.x = -Math.PI / 2;
  }

  // ---------- Plataforma de metal torneado ----------
  const circulos = textura(torneado);
  const superficie = mat({ color: 0x1a1a1b, metalness: 0.85, roughness: 0.72, roughnessMap: circulos, bumpMap: circulos, bumpScale: 0.35 }, 0.14);
  const canto = mat({ color: 0x151517, metalness: 0.9, roughness: 0.35 }, 0.35);
  poner(base, new THREE.CylinderGeometry(1.45, 1.52, ALTURA, 128), [canto, superficie, canto], 0, ALTURA / 2, 0);
  for (const [r, grosor, y] of [[1.45, 0.011, ALTURA], [1.2, 0.003, ALTURA + 0.001], [1.52, 0.008, 0.012]]) {
    aro(base, cromo, r, grosor, 0, y, 0).rotation.x = Math.PI / 2;
  }
  // Tornillos alrededor
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12;
    cilindro(base, cromo, 0.016, 0.008, Math.sin(a) * 1.37, ALTURA + 0.003, Math.cos(a) * 1.37);
  }
  // Filo de luz bajo la plataforma
  const filo = new THREE.Mesh(new THREE.TorusGeometry(1.535, 0.004, 8, 200), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  filo.rotation.x = Math.PI / 2;
  filo.position.y = 0.045;
  base.add(filo);

  // Reflejo de la moto sobre la plataforma
  const espejo = new Reflector(new THREE.CircleGeometry(1.43, 96), {
    textureWidth: 768, textureHeight: 768, clipBias: 0.003,
    shader: {
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, fuerza: { value: 0 } },
      vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 local;
        void main() { local = position.xy; vUv = textureMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      // Se toman varios puntos vecinos para que se vea suave, como metal pulido
      fragmentShader: `uniform sampler2D tDiffuse; uniform float fuerza; varying vec4 vUv; varying vec2 local;
        void main() { vec2 uv = vUv.xy / vUv.w; float d = 0.004;
        vec3 c = texture2D(tDiffuse, uv).rgb * 0.4
          + texture2D(tDiffuse, uv + vec2(d, d)).rgb * 0.15 + texture2D(tDiffuse, uv + vec2(-d, d)).rgb * 0.15
          + texture2D(tDiffuse, uv + vec2(d, -d)).rgb * 0.15 + texture2D(tDiffuse, uv + vec2(-d, -d)).rgb * 0.15;
        float borde = 1.0 - smoothstep(0.8, 1.43, length(local));
        gl_FragColor = vec4(c * borde * 0.5 * fuerza, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    },
  });
  espejo.rotation.x = -Math.PI / 2;
  espejo.position.y = ALTURA + 0.004;
  espejo.material.transparent = true;
  espejo.material.depthWrite = false;
  espejo.material.blending = THREE.AdditiveBlending;
  base.add(espejo);
  base.traverse(o => o.layers.set(ESCENARIO));
  escena.add(base);

  return {
    // nivel: 0 apagado, 1 encendido
    encender(nivel) {
      luces.forEach(l => { l.intensity = 7 * nivel; });
      materiales.forEach(m => { m.envMapIntensity = m.userData.fuerza * nivel; });
      filo.material.color.set(0xbfb7a8).multiplyScalar(nivel);
      espejo.material.uniforms.fuerza.value = nivel;
    },
    // Esconde la pared que quede entre la cámara y la moto
    ocultar(camara) {
      muros.forEach(({ g, hacia }) => { g.visible = camara.position.dot(hacia) < RADIO - 1.2; });
    },
  };
}

// Dos luces sobre la moto: solo se ve el haz, no la lámpara
export function crearLamparas(escena) {
  const derecha = new THREE.Vector3(3.2, 0, -3.4).normalize(); // a los lados en la vista inicial
  const haces = new THREE.Group();
  escena.add(haces);

  const lamparas = [-1, 1].map(signo => {
    const arriba = derecha.clone().multiplyScalar(signo * 1.05).setY(3.1);
    const abajo = derecha.clone().multiplyScalar(signo * 0.35).setY(0.2);

    // El haz es un cono que se desvanece en las dos puntas
    const largo = arriba.distanceTo(abajo);
    const haz = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.75, largo, 64, 1, true),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        uniforms: { fuerza: { value: 0 } },
        vertexShader: `varying float alto; varying vec3 n; varying vec3 ojo;
          void main() { alto = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0);
          n = normalMatrix * normal; ojo = -p.xyz; gl_Position = projectionMatrix * p; }`,
        fragmentShader: `uniform float fuerza; varying float alto; varying vec3 n; varying vec3 ojo;
          void main() { float borde = pow(abs(dot(normalize(n), normalize(ojo))), 2.5);
          float puntas = smoothstep(0.0, 0.45, alto) * (1.0 - smoothstep(0.8, 1.0, alto));
          gl_FragColor = vec4(1.0, 0.93, 0.82, puntas * borde * 0.11 * fuerza); }`,
      })
    );
    haz.position.addVectors(arriba, abajo).multiplyScalar(0.5);
    haz.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), arriba.clone().sub(abajo).normalize());
    haz.layers.set(ESCENARIO);
    haces.add(haz);

    // Polvo flotando dentro del haz
    const cantidad = 170;
    const posiciones = new Float32Array(cantidad * 3);
    const fases = new Float32Array(cantidad);
    for (let i = 0; i < cantidad; i++) {
      const t = 0.12 + azar() * 0.75;                 // altura dentro del cono
      const r = (0.75 - 0.69 * t) * Math.sqrt(azar()); // más ancho abajo
      const a = azar() * Math.PI * 2;
      posiciones.set([Math.cos(a) * r, (t - 0.5) * largo, Math.sin(a) * r], i * 3);
      fases[i] = azar();
    }
    const forma = new THREE.BufferGeometry();
    forma.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));
    forma.setAttribute('fase', new THREE.BufferAttribute(fases, 1));
    const polvo = new THREE.Points(forma, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { fuerza: { value: 0 }, tiempo: { value: 0 } },
      vertexShader: `attribute float fase; uniform float tiempo; varying float brillo;
        void main() {
          vec3 p = position + vec3(sin(tiempo * 0.25 + fase * 6.3) * 0.05, sin(tiempo * 0.14 + fase * 20.0) * 0.1, cos(tiempo * 0.2 + fase * 11.0) * 0.05);
          brillo = 0.25 + 0.75 * abs(sin(tiempo * 0.5 + fase * 30.0));
          vec4 vista = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (6.0 + fase * 13.0) / -vista.z;
          gl_Position = projectionMatrix * vista;
        }`,
      fragmentShader: `uniform float fuerza; varying float brillo;
        void main() { float punto = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(1.0, 0.92, 0.78, punto * brillo * fuerza * 0.45); }`,
    }));
    polvo.layers.set(ESCENARIO);
    haz.add(polvo);

    const luz = new THREE.SpotLight(0xfff1dc, 0, 9, Math.PI / 5, 0.75, 1.5);
    luz.position.copy(arriba);
    luz.target.position.copy(abajo).setY(0.4);
    luz.castShadow = true;
    luz.shadow.mapSize.set(1024, 1024);
    luz.shadow.bias = -0.0002;
    luz.shadow.normalBias = 0.02;
    escena.add(luz, luz.target);

    return { luz, haz, polvo };
  });

  return {
    haces,
    encender(nivel) {
      lamparas.forEach(({ luz, haz, polvo }) => {
        luz.intensity = 21 * nivel;
        haz.material.uniforms.fuerza.value = nivel;
        polvo.material.uniforms.fuerza.value = nivel;
      });
    },
    animar(segundos) {
      lamparas.forEach(({ polvo }) => { polvo.material.uniforms.tiempo.value = segundos; });
    },
  };
}
