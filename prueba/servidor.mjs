// Servidor local mínimo para ver la prueba: node prueba/servidor.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const puerto = 5180;
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.glb': 'model/gltf-binary' };
const permitidas = [join(raiz, 'prueba') + sep, join(raiz, 'modelos') + sep];

createServer(async (pedido, respuesta) => {
  try {
    let ruta = decodeURIComponent(new URL(pedido.url, 'http://localhost').pathname);
    if (ruta === '/') {
      respuesta.writeHead(302, { Location: '/prueba/' }).end();
      return;
    }
    if (ruta.endsWith('/')) ruta += 'index.html';
    const archivo = join(raiz, ruta);
    if (!permitidas.some(carpeta => archivo.startsWith(carpeta))) throw new Error('fuera de la carpeta');
    const contenido = await readFile(archivo);
    respuesta.writeHead(200, {
      'Content-Type': tipos[extname(archivo)] ?? 'application/octet-stream',
      'Content-Length': contenido.length,
    }).end(contenido);
  } catch {
    respuesta.writeHead(404).end('No encontrado');
  }
}).listen(puerto, '127.0.0.1', () => console.log(`Abre http://localhost:${puerto}`));
