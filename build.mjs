// Arma dist/index.html: un solo archivo que funciona sin internet.
import { build } from 'esbuild';
import { readFileSync as rd, writeFileSync, mkdirSync } from 'node:fs';
const names = 'WebGLRenderer Scene PerspectiveCamera Fog HemisphereLight DirectionalLight PointLight CanvasTexture SRGBColorSpace RepeatWrapping MeshLambertMaterial MeshBasicMaterial DoubleSide BackSide AdditiveBlending Color BufferGeometry Float32BufferAttribute Mesh Group IcosahedronGeometry SphereGeometry PlaneGeometry BoxGeometry CylinderGeometry ShaderMaterial Vector3 Matrix4 Euler Quaternion InstancedMesh DynamicDrawUsage LineSegments LineBasicMaterial ACESFilmicToneMapping PCFSoftShadowMap'.split(' ');
const r = await build({ stdin: { contents: `export {${names}} from 'three';export {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';`, resolveDir: '.' }, bundle: true, minify: true, format: 'iife', globalName: 'THREE', write: false, legalComments: 'inline' });
const font = (fam, w, f) => `@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${rd('node_modules/@fontsource/' + f).toString('base64')}) format("woff2")}`;
const css = rd('src/style.css', 'utf8').replace('/*FONTS*/', () => font('Lilita One', 400, 'lilita-one/files/lilita-one-latin-400-normal.woff2') + '\n' + font('Nunito', '600 700', 'nunito/files/nunito-latin-700-normal.woff2'));
const js = ['world', 'zonas', 'engine', 'entities', 'game', 'ui', 'vida', 'inicio'].map(f => rd(`src/${f}.js`, 'utf8')).join('\n');
const html = rd('src/index.html', 'utf8').replace('/*CSS*/', () => css).replace('/*THREE*/', () => r.outputFiles[0].text.replaceAll('</script', '<\\/script')).replace('/*JS*/', () => js);
mkdirSync('dist', { recursive: true }); writeFileSync('dist/index.html', html); console.log('dist/index.html', (html.length / 1024 | 0) + ' KB');
