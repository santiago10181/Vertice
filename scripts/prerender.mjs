import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const template = await readFile('dist/index.html', 'utf8');
const outDir = 'dist/.ssr';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

try {
  const bundle = await build({
    logLevel: 'warn',
    build: { ssr: 'src/render.jsx', outDir, copyPublicDir: false },
  });
  const entry = bundle.output.find(chunk => chunk.isEntry);
  const { paths, render } = await import(pathToFileURL(resolve(outDir, entry.fileName)).href);
  for (const path of paths) {
    const { html, title, description } = render(path);
    const page = template
      .replace(/<title>.*?<\/title>/, () => '<title>' + escape(title) + '</title>')
      .replace(/<meta property="og:title" content="[^"]*"/, () => '<meta property="og:title" content="' + escape(title) + '"')
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, (_, start) => start + escape(description) + '"')
      .replace('<div id="app"></div>', () => '<div id="app" data-page="' + path + '">' + html + '</div>');
    if (!page.includes('data-page=') || !page.includes('<h1')) throw new Error('No se pudo generar ' + path);
    const file = join('dist', (path === '/' ? 'index' : path.slice(1)) + '.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page);
  }
  console.log('HTML generado para ' + (paths.length - 1) + ' páginas y el error 404.');
} finally {
  await rm(outDir, { force: true, recursive: true });
}
