// Baja las fotos de ejemplo (Unsplash, licencia libre) a assets/fotos/ y arma
// picadas-demo-completo.html: UN solo archivo con todo adentro (fotos, CSS y JS),
// que se ve bien aunque abras el archivo desde el celu sin internet.
//
// Uso (Node 18 o superior, con internet):   node armar-html-completo.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname } from 'node:path';

// nombre de archivo -> [id de la foto en Unsplash, ancho]
const FOTOS = {
  'hero': ['photo-1784294460349-591c4cd81400', 1400],
  'premium': ['photo-1773754109448-13d2af138059', 1000],
  'estandar': ['photo-1616631124348-c63521eb484c', 1000],
  'dulce': ['photo-1767500536243-bf6807a331e4', 1000],
  'picaditas': ['photo-1769772619357-216a3085f718', 1000],
  'regalitos': ['photo-1695606392727-d8b959879721', 1000],
  'fiestas': ['photo-1678572823447-45fc146df43c', 1000],
  'antipasto': ['photo-1614874044863-95c6cc6b6cf3', 1200],
  'mesa': ['photo-1764236307312-6ead0505ad3a', 1400],
  'salame': ['photo-1768758922609-fd805f703507', 800],
  'quesos': ['photo-1707079288822-be30b3d1de72', 800],
  'cortes': ['photo-1620578504566-6d883f9aaddb', 800],
  'aceitunas': ['photo-1767500536251-e9781c0b5eb5', 800],
  'queso-corte': ['photo-1558221693-89a565d7ecd8', 800],
  'chorizo': ['photo-1769772511161-08b61a55f553', 800],
  'colgados': ['photo-1529241160658-a8a2a0d86620', 800],
  'tabla': ['photo-1774689338470-e4ae7d63670d', 800],
};

await mkdir('assets/fotos', { recursive: true });
let ok = 0;
for (const [nombre, [id, w]] of Object.entries(FOTOS)) {
  const destino = `assets/fotos/${nombre}.jpg`;
  try {
    const res = await fetch(`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const tipo = res.headers.get('content-type') || '';
    if (!res.ok || !tipo.startsWith('image/')) throw new Error(`HTTP ${res.status}`);
    await writeFile(destino, Buffer.from(await res.arrayBuffer()));
    console.log('OK     ', destino);
    ok += 1;
  } catch (err) {
    console.log(existsSync(destino) ? 'YA ESTABA' : 'FALLÓ  ', destino, '-', err.message);
  }
}

// ---- Armado del HTML único ----
const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const aDataUri = async (ruta) => `data:${mime[extname(ruta)]};base64,${(await readFile(ruta)).toString('base64')}`;

let html = await readFile('index.html', 'utf8');
let css = await readFile('styles.css', 'utf8');
let js = await readFile('script.js', 'utf8');

const archivos = ['assets/logo.png', 'assets/favicon.png', ...Object.keys(FOTOS).map((n) => `assets/fotos/${n}.jpg`)];
for (const ruta of archivos) {
  if (!existsSync(ruta)) continue;
  const uri = await aDataUri(ruta);
  html = html.split(ruta).join(uri);
  css = css.split(ruta).join(uri);
  js = js.split(ruta).join(uri);
}

html = html.replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${css}\n</style>`);
html = html.replace('<script src="script.js"></script>', () => `<script>\n${js}\n</script>`);
await writeFile('picadas-demo-completo.html', html);

console.log(`\n${ok} de ${Object.keys(FOTOS).length} fotos descargadas.`);
console.log(`Listo: picadas-demo-completo.html (${Math.round(html.length / 1024)} KB). Pasalo al celu y abrilo con Chrome.`);
if (ok < Object.keys(FOTOS).length) console.log('Si alguna foto falló, revisá tu conexión y volvé a correr el comando.');
