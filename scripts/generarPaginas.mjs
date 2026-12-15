import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// Vite ya compiló el cliente. Guardamos su plantilla antes de sobrescribir index.html.
const plantilla = await readFile('dist/index.html', 'utf8');
const directorioTemporal = 'dist/.ssr';

/** Convierte el JSX en un módulo que Node puede ejecutar durante la compilación. */
async function cargarGenerador() {
  const compilacion = await build({
    logLevel: 'warn',
    build: { ssr: 'src/generarPagina.jsx', outDir: directorioTemporal, copyPublicDir: false },
  });
  if (!('output' in compilacion))
    throw new Error('Se esperaba una sola compilación del generador.');
  const entrada = compilacion.output.find((archivo) => archivo.type === 'chunk' && archivo.isEntry);
  if (!entrada) throw new Error('Falta el módulo de entrada para generar las páginas.');

  const archivo = resolve(directorioTemporal, entrada.fileName);
  return import(pathToFileURL(archivo).href);
}

/** Los textos de las etiquetas meta se insertan fuera del árbol que escapa React. */
function escaparHtml(valor) {
  return valor
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/** Inserta los metadatos y marca la ruta para que cliente.jsx pueda hidratarla. */
function completarPlantilla(ruta, { html, titulo, descripcion }) {
  const tituloSeguro = escaparHtml(titulo);
  const descripcionSegura = escaparHtml(descripcion);
  return plantilla
    .replace(/<title>.*?<\/title>/, () => `<title>${tituloSeguro}</title>`)
    .replace(
      /<meta property="og:title" content="[^"]*"/,
      () => `<meta property="og:title" content="${tituloSeguro}"`,
    )
    .replace(
      /(<meta (?:name="description"|property="og:description") content=")[^"]*"/g,
      (_, inicio) => inicio + descripcionSegura + '"',
    )
    .replace(
      '<div id="app"></div>',
      () => `<div id="app" data-page="${escaparHtml(ruta)}">${html}</div>`,
    );
}

/** Conserva los subdirectorios de cada URL y reserva index.html para Inicio. */
async function guardarPagina(ruta, pagina) {
  if (!pagina.includes('data-page=') || !pagina.includes('<h1')) {
    throw new Error('No se pudo generar ' + ruta);
  }
  const nombre = ruta === '/' ? 'index' : ruta.slice(1);
  const archivo = join('dist', nombre + '.html');
  await mkdir(dirname(archivo), { recursive: true });
  await writeFile(archivo, pagina);
}

try {
  const { rutas, generarPagina } = await cargarGenerador();
  for (const ruta of rutas) {
    const pagina = completarPlantilla(ruta, generarPagina(ruta));
    await guardarPagina(ruta, pagina);
  }
  console.log(`HTML generado para ${rutas.length - 1} páginas y el error 404.`);
} finally {
  // El código para Node nunca forma parte del sitio publicado.
  await rm(directorioTemporal, { force: true, recursive: true });
}
