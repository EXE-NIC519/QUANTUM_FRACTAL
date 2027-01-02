/* ===== MOTOR 3D (WebGL): texturas dibujadas por código, ciudad por sectores, cielo y luces ===== */
const canvasEl = document.getElementById('c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.getElementById('sinGL').hidden = false; throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, .05, 900);
scene.fog = new THREE.Fog('#cfe6f5', 22, 74);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#8a7a66', 1.2), sun = new THREE.DirectionalLight('#fff', 2.4), lamp = new THREE.PointLight('#ffd9a0', 0, 9, 1.3);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 90 });
scene.add(hemi, sun, sun.target, lamp);

/* --- Atlas: 32 azulejos de 128 px + 32 carteles de 256x64 --- */
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const AH = 1536, atlas = mk(1024, AH), glowA = mk(1024, AH), qa = atlas.getContext('2d'), qe = glowA.getContext('2d');
qa.fillStyle = '#fff'; qa.fillRect(0, 0, 1024, AH); qe.fillStyle = '#000'; qe.fillRect(0, 0, 1024, AH);
const TILE = {};
let tileN = 0;
function tile(name, paint, glow) {
  const i = tileN++, X = i % 8 * 128, Y = (i / 8 | 0) * 128;
  TILE[name] = [(X + 3) / 1024, 1 - (Y + 125) / AH, (X + 125) / 1024, 1 - (Y + 3) / AH];
  for (const [q, f] of [[qa, paint], [qe, glow]]) if (f) {
    q.save(); q.beginPath(); q.rect(X, Y, 128, 128); q.clip(); q.translate(X, Y);
    f(q, (c, a, b, w, h) => { q.fillStyle = c; q.fillRect(a, b, w, h); }); q.restore();
  }
}
const grime = (q, n = 260, a = .05) => { for (let k = 0; k < n; k++) { q.fillStyle = `rgba(${k % 2 ? '0,0,0' : '255,255,255'},${a})`; q.fillRect((k * 47.3) % 128, (k * 91.7) % 128, 3 + k % 5, 2 + k % 4); } };
const glass = (q, r, x, y, w, h) => { const k = q.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, '#9fd3ee'); k.addColorStop(1, '#41708f'); r(k, x, y, w, h); q.fillStyle = 'rgba(255,255,255,.35)'; q.beginPath(); q.moveTo(x + w * .15, y); q.lineTo(x + w * .4, y); q.lineTo(x + w * .1, y + h); q.lineTo(x, y + h); q.lineTo(x, y + h * .5); q.fill(); };
const win = (q, r) => { grime(q); r('rgba(0,0,0,.25)', 28, 22, 76, 80); r('#fbf7ec', 26, 18, 76, 80); glass(q, r, 32, 24, 64, 68); r('#fbf7ec', 61, 24, 6, 68); r('#fbf7ec', 32, 52, 64, 5); r('#d9d0bd', 22, 98, 84, 8); r('rgba(0,0,0,.2)', 22, 106, 84, 4); };
const lit = (q, r) => { r('#ffc766', 32, 24, 29, 28); r('#ffb347', 67, 24, 29, 28); r('#ff9f3c', 32, 57, 29, 35); r('#ffc766', 67, 57, 29, 35); };
tile('liso', q => 0);
tile('pared', q => grime(q, 420));
tile('ventana', win);
tile('ventanaLuz', win, lit);
tile('postigo', (q, r) => { win(q, r); for (const X of [4, 102]) { r('#3f6b55', X, 18, 22, 80); for (let k = 0; k < 9; k++) r('rgba(0,0,0,.25)', X + 3, 23 + k * 8, 16, 3); } }, lit);
tile('puerta', (q, r) => { grime(q); r('#e9dfca', 26, 10, 76, 118); r('#5b3520', 34, 18, 60, 110); r('#7a4a28', 39, 24, 22, 42); r('#7a4a28', 67, 24, 22, 42); r('#7a4a28', 39, 74, 22, 46); r('#7a4a28', 67, 74, 22, 46); r('#ffd23f', 60, 70, 7, 7); });
const vidriera = (food) => (q, r) => { r('#3a2a22', 0, 0, 128, 128); const k = q.createLinearGradient(0, 0, 0, 128); k.addColorStop(0, '#ffe9b8'); k.addColorStop(1, '#e8b96a'); r(k, 7, 8, 114, 92); food(q, r); r('rgba(255,255,255,.25)', 14, 8, 16, 92); r('#6b4a30', 0, 100, 128, 28); r('#8a6038', 6, 106, 116, 16); };
const vLuz = (q, r) => r('#c98a3a', 7, 8, 114, 92);
const pizzaArt = (q, r) => [[34, 70], [92, 70], [63, 38]].forEach(([a, b], n) => { for (const [R, c] of [[22, '#c9782a'], [18, '#d8402a'], [16, '#ffd77a']]) { q.fillStyle = c; q.beginPath(); q.arc(a, b, R, 0, 7); q.fill(); } for (let k = 0; k < 6; k++) { q.fillStyle = ['#b3261e', '#fff3d0', '#2e7d32'][n]; q.beginPath(); q.arc(a + Math.cos(k) * 10, b + Math.sin(k) * 10, 3, 0, 7); q.fill(); } });
const coneArt = (q, r) => [26, 64, 102].forEach((a, n) => { q.fillStyle = ['#f27ba5', '#8fd9a8', '#7a4a28'][n]; q.beginPath(); q.arc(a, 42, 16, 0, 7); q.arc(a, 26, 11, 0, 7); q.fill(); q.fillStyle = '#d9a45b'; q.beginPath(); q.moveTo(a - 14, 50); q.lineTo(a + 14, 50); q.lineTo(a, 94); q.fill(); });
tile('vPizza', vidriera(pizzaArt), vLuz); tile('vHelado', vidriera(coneArt), vLuz);
tile('vidriera', (q, r) => { r('#2c3440', 0, 0, 128, 128); glass(q, r, 8, 8, 53, 104); glass(q, r, 67, 8, 53, 104); }, (q, r) => { r('#8a6a3a', 8, 8, 53, 104); r('#8a6a3a', 67, 8, 53, 104); });
tile('puertaVidrio', (q, r) => { r('#2c3440', 0, 0, 128, 128); glass(q, r, 22, 12, 40, 110); glass(q, r, 66, 12, 40, 110); r('#e8e2d0', 58, 60, 3, 24); r('#e8e2d0', 67, 60, 3, 24); }, (q, r) => { r('#b98a4a', 22, 12, 40, 110); r('#b98a4a', 66, 12, 40, 110); });
const ofi = (q, r) => { r('#c9d2da', 0, 0, 128, 128); for (let k = 0; k < 3; k++) glass(q, r, 5 + k * 42, 22, 35, 82); r('#8f9aa5', 0, 112, 128, 10); };
tile('oficina', ofi); tile('oficinaLuz', ofi, (q, r) => { r('#ffe2a0', 5, 22, 35, 82); r('#cfe3ff', 89, 22, 35, 82); });
tile('persiana', (q, r) => { for (let k = 0; k < 16; k++) { r('#8b929b', 0, k * 8, 128, 8); r('#646b75', 0, k * 8 + 6, 128, 2); } r('#4b515a', 52, 112, 24, 6); });
tile('ladrillo', (q, r) => { r('#d9c6b4', 0, 0, 128, 128); for (let b = 0; b < 12; b++) for (let a = -1; a < 5; a++) r(['#fff', '#eadfd8', '#d8c8be'][(a * 3 + b * 5 + 9) % 3], a * 32 + (b % 2) * 16 + 1, b * 10.7 + 1, 30, 9); });
tile('industrial', (q, r) => { for (let k = 0; k < 16; k++) r(k % 2 ? '#fff' : '#d5dadd', k * 8, 0, 8, 128); r('#3b444d', 10, 34, 108, 44); for (let k = 0; k < 4; k++) glass(q, r, 14 + k * 26, 38, 22, 36); }, (q, r) => { for (let k = 0; k < 4; k++) r('#8a7a4a', 14 + k * 26, 38, 22, 36); });
/* Grafitis del barrio */
[['BARRIO', '#ff3fa4'], ['CUBO', '#19b36b'], ['TITO', '#ffc21a'], ['2003', '#2aa8f0']].forEach(([w, c], n) => tile('graf' + n, q => { grime(q); for (let k = 0; k < 500; k++) { q.fillStyle = k % 2 ? c : '#7b3fd1'; q.globalAlpha = .22; q.fillRect(64 + Math.cos(k) * (k % 60), 72 + Math.sin(k * 1.7) * (k % 34), 4, 4); } q.globalAlpha = 1; q.translate(64, 76); q.rotate(-.12); q.font = `900 ${w.length > 4 ? 34 : 46}px "Lilita One",Impact,sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round'; for (const [lw, s] of [[14, '#111'], [6, '#fff']]) { q.lineWidth = lw; q.strokeStyle = s; q.strokeText(w, 0, 0, 116); } q.fillStyle = c; q.fillText(w, 0, 0, 116); }));
['zona sur', 'los pibes', 'tito fue acá', 'barrio 03'].forEach((w, n) => tile('firma' + n, q => { grime(q); q.translate(64, 86); q.rotate(-.08); q.font = 'italic 700 24px cursive'; q.textAlign = 'center'; q.fillStyle = ['#111', '#b3202a', '#2456c9', '#1c7a48'][n]; q.fillText(w, 0, 0, 118); q.fillRect(-46, 8, 92, 3); }));
const franja = c => (q, r) => { for (let k = 0; k < 8; k++) r(k % 2 ? '#fff' : c, k * 16, 0, 16, 128); };
tile('toldoV', franja('#2e7d32')); tile('toldoC', franja('#2fb3c8')); tile('toldoR', franja('#d62828'));
tile('cruz', (q, r) => { r('#fff', 0, 0, 128, 128); r('#d62828', 48, 16, 32, 96); r('#d62828', 16, 48, 96, 32); }, (q, r) => { r('#e0353a', 48, 16, 32, 96); r('#e0353a', 16, 48, 96, 32); });
const zoc = r => { r('#6b4a30', 0, 112, 128, 16); r('#8a6038', 0, 110, 128, 3); };
tile('casa', (q, r) => { grime(q); zoc(r); });
tile('casaVentana', (q, r) => { grime(q); zoc(r); r('#b5473f', 10, 14, 108, 6); r('#fff', 26, 18, 76, 66); const k = q.createLinearGradient(0, 24, 0, 80); k.addColorStop(0, '#6fb9ea'); k.addColorStop(1, '#d8efff'); r(k, 32, 24, 64, 54); r('#fff', 61, 24, 6, 54); r('#c8574e', 12, 18, 20, 74); r('#c8574e', 96, 18, 20, 74); });
tile('casaCuadro', (q, r) => { grime(q); zoc(r); r('#c9a13b', 32, 22, 64, 48); r('#8ecbe8', 38, 28, 52, 22); r('#5f9e55', 38, 46, 52, 18); r('#e08a4a', 56, 38, 16, 14); r('#a8433a', 54, 34, 20, 5); });
tile('madera', (q, r) => { for (let k = 0; k < 4; k++) { r(['#fff', '#e9dccb', '#f5ebdc', '#dccbb5'][k], 0, k * 32, 128, 32); r('#7a5a3c', 0, k * 32, 128, 2); r('#7a5a3c', (k * 53) % 128, k * 32, 2, 32); } });
/* Carteles */
const SIGN = {}, signs = [['PIZZA', '#b3261e', '#ffe9a8'], ['HELADOS', '#1c93ab', '#fff'], ['ESCUELA', '#1f5d3a', '#fff'], ['SÚPER CUBO', '#17633f', '#ffd23f'], ['HOSPITAL', '#fff', '#c81f2a'], ['AEROLÍNEA CUBO', '#1d4f8f', '#fff'], ['BARBERÍA', '#1c1c26', '#ffd23f'], ['FÁBRICA DE SILLAS', '#6e4a2a', '#ffe9c4'], ['FÁBRICA DE AUTOS', '#39424b', '#ffd23f'], ['FÁBRICA DE BICIS', '#2d6a45', '#fff'], ['MICROONDAS', '#5a3f50', '#ffd6ea'], ['GIMNASIO', '#8a2f55', '#fff'], ['TREN CENTRO', '#1f4fbf', '#fff'], ['TREN PLAYA', '#1f4fbf', '#fff'], ['KIOSCO', '#e11d74', '#fff'], ['ALMACÉN', '#c9781f', '#fff6e0'], ['FERRETERÍA', '#2b1b3d', '#ffd23f'], ['CIBER 2003', '#141a3a', '#5af0c8'], ['LIBRERÍA', '#365c9a', '#fff'], ['AEROPUERTO', '#1d4f8f', '#fff'], ['VENTA DE PASAJES', '#e11d74', '#fff'], ['CHECK-IN', '#1d4f8f', '#ffd23f'], ['SEGURIDAD', '#2b1b3d', '#fff'], ['MIGRACIONES', '#17633f', '#fff'], ['EMBARQUE', '#ffd23f', '#2b1b3d'], ['FREE SHOP', '#c9781f', '#fff'], ['UNIVERSIDAD', '#5a2430', '#ffe9c4'], ['EL LADRILLO', '#d8402a', '#fff3da'], ['LA MUZZA', '#2f66d0', '#ffd23f'], ['EMPLEO', '#0f6d6e', '#fff'], ['BANCO CUBO', '#0e3b2e', '#ffd23f'], ['CAJA', '#0e3b2e', '#fff'], ['CUENTAS', '#0e3b2e', '#fff'], ['TRÁMITES', '#0e3b2e', '#fff'], ['VETERINARIA', '#1f7a6a', '#fff'], ['ARQUITECTURA', '#33363d', '#ffd23f'], ['BOMBEROS', '#b3261e', '#fff'], ['CENTRO VECINAL', '#2f66d0', '#ffd23f'], ['GASTRONOMÍA', '#1f7a6a', '#fff3da'], ['HAMBURGUESAS', '#ffc21a', '#b3261e'], ['VEGANO', '#2e7d32', '#fff'], ['ITALIANO', '#fff', '#1c7a48'], ['FRANCÉS', '#1f3f9c', '#fff'], ['PARRILLA', '#3a2418', '#ffd98a'], ['CENTRO ESPACIAL', '#10204a', '#fff'], ['VILLA OLÍMPICA', '#1d4f8f', '#fff'], ['TIRO', '#2b1b3d', '#ffd23f'], ['ARQUERÍA', '#17633f', '#fff'], ['BARRIO NUEVO', '#3f7a2e', '#fff'], ['COMISARÍA', '#142a56', '#fff'], ['CORREO', '#ffd23f', '#1f3f8f'], ['TALLER', '#33363d', '#ffd23f'], ['RECICLADO', '#2e7d32', '#fff'], ['PANADERÍA', '#8a4a22', '#ffe9c4'], ['COLECTIVOS', '#c9501f', '#fff'], ['VIVERO', '#3f7a2e', '#ffe9a8'], ['LABORATORIO', '#fff', '#1d6f8f'], ['PÍO FURIA', '#b3261e', '#ffe9a8'], ['CUBO DASH', '#141a3a', '#5af0c8'], ['ZONA FINAL', '#3a4a2a', '#ffd23f'], ['PUPO', '#7a4a28', '#ffd6ea'], ['MEMES', '#7b3fc4', '#fff'], ['MUNDO BLOQUE', '#3f7a2e', '#fff'], ['ZONA DE RIESGO', '#ffd23f', '#1b1b22'], ['CINE', '#b3202a', '#ffd23f'], ['BATIDOS', '#e11d74', '#fff'], ['MUSEO', '#10204a', '#5af0c8'], ['ELECTRO CUBO', '#1d4f8f', '#ffd23f'], ['SHOPPING', '#7b3fc4', '#fff'], ['HOTEL', '#2b1b3d', '#ffd98a'], ['BIBLIOTECA', '#5a3018', '#ffe9c4'], ['TEATRO', '#8f1620', '#ffd98a'], ['FARMACIA', '#fff', '#1c9a4a'], ['NAFTA', '#1f7a6a', '#ffd23f'], ['MUNICIPIO', '#2f66d0', '#fff'], ['TRENES', '#1f4fbf', '#fff'], ['ACUARIO', '#1573a8', '#d8f8ff'], ['CIENCIA', '#0b2a5a', '#5af0c8'], ['CELULARES', '#1b1b22', '#5ac8fa'], ['DEPORTES', '#d8402a', '#fff'], ['ELEGANTE', '#2b1b3d', '#ffd98a'], ['GRANJA', '#3f7a2e', '#ffe9a8'], ['FUSIÓN', '#0b2a5a', '#ff8fe0']];
signs.forEach(([w, bg, fg], i) => {
  const X = i % 4 * 256, Z = 512 + (i / 4 | 0) * 48, Y = 0;
  for (const [q, b, f] of [[qa, bg, fg], [qe, '#141414', fg]]) { q.save(); q.translate(0, Z); q.scale(1, .75); q.fillStyle = b; q.fillRect(X, Y, 256, 64); q.strokeStyle = f; q.lineWidth = 3; q.strokeRect(X + 6, Y + 6, 244, 52); q.fillStyle = f; q.font = '38px "Lilita One",Impact,sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(w, X + 128, Y + 34, 226); q.restore(); }
  SIGN[w] = [(X + 2) / 1024, 1 - (Z + 46) / AH, (X + 254) / 1024, 1 - (Z + 2) / AH];
});
const tex = (c, rep) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const matCity = new THREE.MeshLambertMaterial({ map: tex(atlas), vertexColors: true, emissiveMap: tex(glowA), emissive: '#fff', emissiveIntensity: 0, side: THREE.DoubleSide });

/* --- Calle: una textura de 6x6 celdas que se repite --- */
const road = mk(1024, 1024);
{
  const q = road.getContext('2d'), u = 1024 / 6, r = (c, a, b, w, h) => { q.fillStyle = c; q.fillRect(a * u, b * u, w * u, h * u); };
  r('#46464d', 0, 0, 6, 6);
  for (let k = 0; k < 9000; k++) { q.fillStyle = k % 2 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.09)'; q.fillRect((k * 131.7) % 1024, (k * 77.31 + k * k * .013) % 1024, 2 + k % 3, 2 + k % 3); }
  q.strokeStyle = 'rgba(20,20,24,.5)'; q.lineWidth = 2; for (let k = 0; k < 6; k++) { q.beginPath(); let X = k * 170, Y = 100 + k * 30; q.moveTo(X, Y); for (let n = 0; n < 7; n++) q.lineTo(X += 14 + n * 3, Y += (n * 37 + k * 13) % 40 - 18); q.stroke(); }
  for (let k = 0; k < 4; k++) { r('#ecc94b', 1.46, 3.2 + k * .72, .08, .38); r('#ecc94b', 3.2 + k * .72, 1.46, .38, .08); }
  for (let k = 0; k < 6; k++) { const o = .68 + k * .29; r('#e4e2dc', o, 2.55, .16, .5); r('#e4e2dc', 2.55, o, .5, .16); r('#e4e2dc', o, 5.95, .16, .05); }
  const vereda = (a, b, w, h) => { r('#b9b1a5', a, b, w, h); q.save(); q.beginPath(); q.rect(a * u, b * u, w * u, h * u); q.clip(); for (let i = 0; i < 31; i++) for (let j = 0; j < 31; j++) if ((i * 5 + j * 3) % 7 < 3) r(['#c9c1b5', '#aea698', '#c2b6a4'][(i + j) % 3], i * .2, j * .2, .2, .2); q.strokeStyle = '#8f877c'; q.lineWidth = 2; for (let k = 0; k < 31; k++) { q.beginPath(); q.moveTo(k * .2 * u, 0); q.lineTo(k * .2 * u, 1024); q.moveTo(0, k * .2 * u); q.lineTo(1024, k * .2 * u); q.stroke(); } q.restore(); };
  vereda(2.4, 2.4, 3.6, 3.6); vereda(0, 0, .6, .6); vereda(2.4, 0, 3.6, .6); vereda(0, 2.4, .6, 3.6);
}
const matRoad = new THREE.MeshLambertMaterial({ map: tex(road, true) });

/* --- Constructor de geometría --- */
const colCache = {}, hex = c => colCache[c] ||= new THREE.Color(c).toArray();
class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(a, b, c, d, n, uv = TILE.liso, col = '#fff') {          // a: abajo-izq, b: abajo-der, c: arriba-der, d: arriba-izq
    const k = this.p.length / 3, h = typeof col == 'string' ? hex(col) : col;
    this.p.push(...a, ...b, ...c, ...d); for (let j = 0; j < 4; j++) { this.n.push(...n); this.c.push(...h); }
    this.u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  /* pared: lado 0 sur(+z) 1 norte(-z) 2 este(+x) 3 oeste(-x); s0,s1 de izquierda a derecha vista desde afuera */
  wall(side, at, s0, s1, y0, y1, uv, col) {
    if (side == 0) this.quad([s0, y0, at], [s1, y0, at], [s1, y1, at], [s0, y1, at], [0, 0, 1], uv, col);
    else if (side == 1) this.quad([s1, y0, at], [s0, y0, at], [s0, y1, at], [s1, y1, at], [0, 0, -1], uv, col);
    else if (side == 2) this.quad([at, y0, s1], [at, y0, s0], [at, y1, s0], [at, y1, s1], [1, 0, 0], uv, col);
    else this.quad([at, y0, s0], [at, y0, s1], [at, y1, s1], [at, y1, s0], [-1, 0, 0], uv, col);
  }
  top(x0, z0, x1, z1, y, uv, col, dn) { this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [0, dn ? -1 : 1, 0], uv, col); }
  box(x0, y0, z0, x1, y1, z1, col, uv) { this.wall(0, z1, x0, x1, y0, y1, uv, col); this.wall(1, z0, x0, x1, y0, y1, uv, col); this.wall(2, x1, z0, z1, y0, y1, uv, col); this.wall(3, x0, z0, z1, y0, y1, uv, col); this.top(x0, z0, x1, z1, y1, uv, col); }
  /* caja centrada en planta */
  cbox(x, y, z, w, h, d, col, uv) { this.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, col, uv); }
  mesh(base, x, y, z, sx, sy, sz, col, HO) {
    const P = base.attributes.position, M = base.attributes.normal, k = this.p.length / 3, h = hex(col), T = TILE.liso, mu = (T[0] + T[2]) / 2, mv = (T[1] + T[3]) / 2;
    for (let j = 0; j < P.count; j++) { const yy = P.getY(j), s = .72 + .28 * (yy + 1) / 2; this.p.push(x + P.getX(j) * sx, y + yy * sy, z + P.getZ(j) * sz); this.n.push(M.getX(j), M.getY(j), M.getZ(j)); this.c.push(h[0] * s, h[1] * s, h[2] * s); HO ? this.u.push(HO[0] + (P.getX(j) * .5 + .5) * (HO[2] - HO[0]), HO[1] + (P.getY(j) * .35 + P.getZ(j) * .15 + .5) * (HO[3] - HO[1])) : this.u.push(mu, mv); this.i.push(k + j); }
  }
  build(mat) { const b = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.c, 3]]) b.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); b.setIndex(this.i); const m = new THREE.Mesh(b, mat); m.receiveShadow = true; return m; }
}
const ico = new THREE.IcosahedronGeometry(1, 1);

/* --- Edificios --- */
const PAL = ['#c25a6e', '#3fa0b0', '#e0a33e', '#7fae6a', '#e2856a', '#8b7fc4', '#e9d9a8', '#d9d2c0', '#5b8fc7', '#cf6f4a', '#f0b8a0'];
const SPEC = {
  7: { f: 2, c: '#e9d3a6', g: 'vPizza', aw: 'toldoV' }, 8: { f: 2, c: '#f6c3d6', g: 'vHelado', aw: 'toldoC' },
  14: { f: 3, c: '#e9d8a6', g: 'ventana', w: 'ventana' }, 15: { f: 2, c: '#dfeee4', g: 'vidriera', aw: 'toldoV' }, 16: { f: 5, c: '#f2f5f7', g: 'vidriera', w: 'oficina' },
  17: { f: 6, c: '#9cc4ea', g: 'vidriera', w: 'oficina' }, 18: { f: 2, c: '#5a5a70', g: 'vidriera', aw: 'toldoR' },
  19: { f: 2, c: '#c79b72', ind: 1 }, 20: { f: 3, c: '#aab6c0', ind: 1 }, 21: { f: 2, c: '#9cc4a8', ind: 1 }, 22: { f: 2, c: '#c4a5b4', ind: 1 },
  23: { f: 2, c: '#d06a94', g: 'vidriera' }, 25: { f: 2, c: '#3a4a9a', g: 'vidriera' }, 26: { f: 3, c: '#e9dcc0', g: 'vidriera', w: 'oficina' }, 24: { f: 3, c: '#bfe0dc', g: 'vidriera', w: 'oficina' },
  27: { f: 2, c: '#bfe8df', g: 'vidriera', aw: 'toldoC' }, 28: { f: 4, c: '#e8e4da', g: 'vidriera', w: 'oficina' }, 29: { f: 2, c: '#d8453a', g: 'persiana' }, 30: { f: 1, c: '#ffd98a', g: 'vidriera' }, 31: { f: 3, c: '#f4efe2', g: 'vidriera', aw: 'toldoV' },
  32: { f: 1, c: '#e2662f', g: 'vidriera', aw: 'toldoR' }, 33: { f: 2, c: '#8cc47a', g: 'vidriera', aw: 'toldoV' }, 34: { f: 2, c: '#e9c99a', g: 'vidriera', aw: 'toldoV' }, 35: { f: 2, c: '#9fb4d8', g: 'vidriera', aw: 'toldoR' }, 36: { f: 1, c: '#a5532f', g: 'vidriera', aw: 'toldoC' },
  52: { f: 2, c: '#7f9cd0', g: 'vidriera' }, 53: { f: 2, c: '#e8d9a0', g: 'vidriera', aw: 'toldoC' }, 54: { f: 1, c: '#9aa5b1', g: 'persiana', ind: 1 }, 55: { f: 1, c: '#8cc48a', ind: 1 }, 56: { f: 2, c: '#f0d2a8', g: 'vidriera', aw: 'toldoR' }, 57: { f: 1, c: '#e8a06a', g: 'vidriera' }, 58: { f: 1, c: '#bfe0a8', g: 'vidriera', aw: 'toldoV' }, 59: { f: 3, c: '#dfeef4', g: 'vidriera', w: 'oficina' },
  60: { f: 3, c: '#a5303a', g: 'vidriera' }, 61: { f: 1, c: '#ff9cc2', g: 'vidriera', aw: 'toldoC' }, 62: { f: 3, c: '#dfe4f0', g: 'vidriera', w: 'oficina' }, 63: { f: 2, c: '#9cc4ea', g: 'vidriera' }, 64: { f: 4, c: '#cdb8f0', g: 'vidriera', w: 'oficina' }, 65: { f: 9, c: '#e9d3a6', g: 'vidriera', w: 'ventana' }, 66: { f: 3, c: '#d9b48a', g: 'ventana', w: 'ventana' }, 67: { f: 3, c: '#e8c8b0', g: 'vidriera' }, 68: { f: 2, c: '#f2f5f7', g: 'vidriera', aw: 'toldoV' }, 69: { f: 1, c: '#e8ecef', g: 'persiana', ind: 1 }, 70: { f: 4, c: '#f0e6d0', g: 'ventana', w: 'ventana' }, 71: { f: 2, c: '#c98a5a', g: 'vidriera', w: 'ventana' }, 72: { f: 2, c: '#8fd0e8', g: 'vidriera' },
  73: { f: 5, c: '#dff1fb', g: 'vidriera', w: 'oficina' }, 74: { f: 2, c: '#c9d6ea', g: 'vidriera', aw: 'toldoC' }, 75: { f: 2, c: '#f0b08a', g: 'vidriera', aw: 'toldoR' }, 76: { f: 2, c: '#d8c8ea', g: 'vidriera', aw: 'toldoV' }
};
/* Cartel de los comercios comunes: también decide a dónde se puede entrar */
const rotulo = (i, j, t) => !SPEC[t]?.c && t != 10 && t != 11 && rnd(i, j, 4) < .4 ? signs[14 + (rnd(i, j, 5) * 5 | 0)][0] : null;
function building(G, i, j, t, label, D) {
  const x0 = 6 * i + 3, z0 = 6 * j + 3, x1 = x0 + 3, z1 = z0 + 3, R = k => rnd(i, j, k), rz = riesgo(i, j) && !SPEC[t]?.c, sp = SPEC[t] || {}, tower = t == 10, house = t == 11;
  const f = pisos(i, j, t), col = sp.c || (tower ? pickR(['#cdd5dc', '#e3dccb', '#b7c6d4'], R(2)) : pickR(D ? D.pal : rz ? ['#a89c8c', '#9b8f86', '#b5a58a', '#8f9a94'] : PAL, R(2)));
  const H = f * F + .04, brick = !tower && !sp.c && R(3) < .3, local = rotulo(i, j, t);
  const sign = label || local;
  for (let s = 0; s < 4; s++) {
    const at = [z1, z0, x1, x0][s], o = s < 2 ? x0 : z0, out = s == 0 || s == 2 ? 1 : -1;
    for (let k = 0; k < 3; k++) for (let n = 0; n < f; n++) {
      const v = rz && !n && R(20 + s * 40 + k * 9) < .7 ? R(21 + s * 40 + k * 9) * .3 : R(20 + s * 40 + k * 9 + n * 3), y = .04 + n * F; let T;
      if (!n) T = sp.g || local ? (k == 1 ? 'puertaVidrio' : sp.g || 'vidriera') : sp.ind ? (k == 1 ? 'persiana' : 'industrial') : k == 1 ? 'puerta' : v < .3 ? (v < .16 ? 'graf' + (v * 25 | 0) : 'firma' + ((v - .16) * 28 | 0)) : v < .42 ? 'persiana' : v < .7 ? 'postigo' : 'ventana';
      else if (n == 1 && sign) T = brick ? 'ladrillo' : 'pared';
      else if (tower || sp.w == 'oficina') T = v < .45 ? 'oficinaLuz' : 'oficina';
      else if (sp.ind) T = 'industrial';
      else T = v < .42 ? 'ventanaLuz' : v < .7 ? 'postigo' : v < .8 && brick ? 'ladrillo' : 'ventana';
      const c = !n && (sp.g || local) && T != 'pared' ? '#fff' : T == 'persiana' ? '#fff' : col;
      G.wall(s, at, o + k, o + k + 1, y, y + F, TILE[T], c);
      if (n > 0 && !tower && !sp.c && k == 1 && !(n == 1 && sign) && R(9) < .6) {     // balcón
        const a = o + k + .06, b = o + k + .94, d = .24 * out, lo = Math.min(at, at + d), hi = Math.max(at, at + d), e = at + d;
        s < 2 ? G.box(a, y, lo, b, y + .05, hi, '#e8e0d0') : G.box(lo, y, a, hi, y + .05, b, '#e8e0d0');
        for (let q = 0; q < 8; q++) { const c0 = a + q * .122; s < 2 ? G.box(c0, y + .05, e - .012, c0 + .02, y + .27, e + .012, '#22252b') : G.box(e - .012, y + .05, c0, e + .012, y + .27, c0 + .02, '#22252b'); }
        s < 2 ? G.box(a, y + .27, e - .018, b, y + .3, e + .018, '#22252b') : G.box(e - .018, y + .27, a, e + .018, y + .3, b, '#22252b');
      }
    }
    if (sign) { const a = o + .42, b = o + 2.58, e = at + out * .07; G.wall(s, e, a, b, F + .16, F + .7, SIGN[sign], '#fff'); s < 2 ? G.top(a, Math.min(at, e), b, Math.max(at, e), F + .7, TILE.liso, '#333') : G.top(Math.min(at, e), a, Math.max(at, e), b, F + .7, TILE.liso, '#333'); }
    if (sp.aw || local) {                                                            // toldo
      const e = at + out * .42, y = F + .08, y2 = F - .16, A = TILE[sp.aw || ['toldoV', 'toldoC', 'toldoR'][R(6) * 3 | 0]], P = (u, w, h) => s < 2 ? [u, h, w] : [w, h, u];
      const l = o + .05, r = o + 2.95; G.quad(P(l, e, y2), P(r, e, y2), P(r, at, y), P(l, at, y), [0, 1, 0], A); G.quad(P(l, e, y2 - .1), P(r, e, y2 - .1), P(r, e, y2), P(l, e, y2), s < 2 ? [0, 0, out] : [out, 0, 0], A);
    }
  }
  G.box(x0 - .07, H, z0 - .07, x1 + .07, H + .1, z1 + .07, tower ? '#8f9aa5' : '#f1e9d8');
  if (house) { const y = H + .1, m = z0 + 1.5, c = '#b5523a'; G.quad([x0 - .15, y, z1 + .15], [x1 + .15, y, z1 + .15], [x1 + .15, y + .8, m], [x0 - .15, y + .8, m], [0, .88, .47], TILE.madera, c); G.quad([x1 + .15, y, z0 - .15], [x0 - .15, y, z0 - .15], [x0 - .15, y + .8, m], [x1 + .15, y + .8, m], [0, .88, -.47], TILE.madera, c); for (const [X, s] of [[x0, -1], [x1, 1]]) G.quad([X, y, z0], [X, y, z1], [X, y + .8, m], [X, y + .8, m], [s, 0, 0], TILE.pared, col); }
  else {
    for (const q of [[x0, z0, x1, z0 + .08], [x0, z1 - .08, x1, z1], [x0, z0, x0 + .08, z1], [x1 - .08, z0, x1, z1]]) G.box(q[0], H + .1, q[1], q[2], H + .26, q[3], col);
    const tx = x0 + .6 + R(7) * 1.4, tz = z0 + .6 + R(8) * 1.4; G.cbox(tx, H + .1, tz, .1, .35, .1, '#555'); G.mesh(ico, tx, H + .72, tz, .34, .36, .34, '#6f8fa8');
    if (R(10) < .5) { G.cbox(x0 + 2.4, H, z0 + .5, .03, 1.1, .03, '#444'); G.cbox(x0 + 2.4, H + .9, z0 + .5, .5, .03, .03, '#444'); G.cbox(x0 + 2.4, H + .75, z0 + .5, .36, .03, .03, '#444'); }
    if (sp.ind) for (const d of [.7, 1.4]) { G.cbox(x0 + d, H, z1 - .6, .3, 1.5, .3, '#b0573f', TILE.ladrillo); G.cbox(x0 + d, H + 1.3, z1 - .6, .34, .1, .34, '#eee'); }
    if (t == 16) for (let s = 0; s < 4; s++) G.wall(s, [z1 + .02, z0 - .02, x1 + .02, x0 - .02][s], (s < 2 ? x0 : z0) + 1.05, (s < 2 ? x0 : z0) + 1.95, 3 * F, 3 * F + .9, TILE.cruz, '#fff');
    if (t == 17) { const y = H + .7, cx = x0 + 1.5, cz = z0 + 1.5; G.mesh(ico, cx, y, cz, 1.3, .2, .2, '#f4f7fa'); G.cbox(cx, y - .03, cz, .4, .05, 2.4, '#d62828'); G.cbox(cx - 1.1, y, cz, .25, .5, .05, '#d62828'); G.cbox(cx - 1.1, y + .05, cz, .25, .04, .8, '#d62828'); G.cbox(cx, H, cz, .12, .6, .12, '#777'); }
    if (t == 18) for (const [X, Z] of [[x0 - .14, z0 - .1], [x1 + .14, z0 - .1]]) for (let k = 0; k < 6; k++) G.cbox(X, .55 + k * .08, Z, .1, .08, .1, ['#d62828', '#fff', '#2456c9'][k % 3]);
  }
}
const pickR = (a, r) => a[r * a.length | 0];

function tree(G, x, z, seed) {
  const s = .8 + rnd(x, z, seed) * .5, k = rnd(x, z, 7), B1 = enBarrio(x, z), pal = B1 && COPA[estac] ? COPA[estac][k * 3 | 0] : k < .22 ? ['#8f6fd0', '#a98be0', '#7a59bd'] : k < .3 ? ['#e08a3a', '#eda750', '#c9702a'] : ['#4d9142', '#65a94f', '#3c7a3a'];
  G.cbox(x, 0, z, .14 * s, .75 * s, .14 * s, '#6b4a30');
  if (B1 && estac == 'invierno' && k < .75) { G.cbox(x, .75 * s, z, .1 * s, .6 * s, .1 * s, '#6b4a30'); for (let n = 0; n < 6; n++) { const a = n * 1.05 + k * 9, r = (.55 - n * .04) * s, y = (.7 + n * .12) * s; viga(G, [x, y, z], [x + Math.cos(a) * r, y + .45 * s, z + Math.sin(a) * r], .055 * s, '#6b4a30'); G.mesh(ico, x + Math.cos(a) * r, y + .47 * s, z + Math.sin(a) * r, .12 * s, .06 * s, .12 * s, '#f4f8ff'); } return; }
  if (B1 && COPA[estac]) for (let n = 0; n < 7; n++) { const a = n * 2.4 + k * 9, r = .3 + n * .08; G.quad([x + Math.cos(a) * r, .07, z + Math.sin(a) * r], [x + Math.cos(a) * r + .09, .07, z + Math.sin(a) * r], [x + Math.cos(a) * r + .09, .07, z + Math.sin(a) * r + .07], [x + Math.cos(a) * r, .07, z + Math.sin(a) * r + .07], [0, 1, 0], undefined, pal[n % 3]); }
  G.mesh(ico, x, 1.15 * s, z, .52 * s, .46 * s, .52 * s, pal[0]); G.mesh(ico, x + .22 * s, 1.42 * s, z + .1 * s, .36 * s, .34 * s, .36 * s, pal[1]); G.mesh(ico, x - .24 * s, 1.35 * s, z - .14 * s, .34 * s, .32 * s, .34 * s, pal[2]);
}
function palm(G, x, z) { for (let k = 0; k < 5; k++) G.cbox(x + k * .035, k * .32, z, .13 - k * .012, .33, .13 - k * .012, k % 2 ? '#a07a4a' : '#8a6438'); for (let k = 0; k < 7; k++) { const a = k * .9, c = Math.cos(a), s = Math.sin(a), X = x + .16; G.quad([X + s * .05, 1.62, z - c * .05], [X + c * .5 + s * .12, 1.82, z + s * .5 - c * .12], [X + c * .5 - s * .12, 1.82, z + s * .5 + c * .12], [X - s * .05, 1.62, z + c * .05], [0, 1, 0], undefined, '#4f9a45'); G.quad([X + c * .5 + s * .12, 1.82, z + s * .5 - c * .12], [X + c * .95, 1.45, z + s * .95], [X + c * .95, 1.45, z + s * .95], [X + c * .5 - s * .12, 1.82, z + s * .5 + c * .12], [0, 1, 0], undefined, '#3f8439'); } }

/* Paredes de la terminal, mostradores y tribunas con hinchada */
function solidoZona(G, a, b, r) {
  const v = g[b][a], S = (b >= 158 && a < 54 || enZ24(a, b)) && sala(a, b);
  if (S) { if (v == 47) for (let s = 0; s < 4; s++) { const [da, db] = [[0, 1], [0, -1], [1, 0], [-1, 0]][s]; if (g[b + db][a + da] == 47) continue; const at = [b + 1, b, a + 1, a][s], o = s < 2 ? a : b; G.wall(s, at, o, o + 1, 0, .3, undefined, S.zoc); G.wall(s, at, o, o + 1, .3, S.h, TILE.pared, S.pared); } G.top(a, b, a + 1, b + 1, S.h - .02, undefined, '#f4f1ea', true); G.top(a, b, a + 1, b + 1, S.h, TILE.pared, '#b9b1a5'); if (a % 3 == 1 && b % 3 == 0 && v != 47) G.cbox(a + .5, S.h - .08, b + .5, .9, .04, .16, '#fff', TILE.ventanaLuz); return; }
  if (v == 40) {
    for (let s = 0; s < 4; s++) { const [da, db] = [[0, 1], [0, -1], [1, 0], [-1, 0]][s], nb = g[b + db][a + da]; if (nb == 40) continue; const at = [b + 1, b, a + 1, a][s], o = s < 2 ? a : b, ext = !enR(a + da, b + db, 32, 90, 52, 104) || a == 32 || a == 51 || b == 90 || b == 103; G.wall(s, at, o, o + 1, 0, 1.3, TILE[ext ? 'vidriera' : 'pared'], ext ? '#fff' : '#e9edf2'); G.wall(s, at, o, o + 1, 1.3, 2.5, TILE[ext ? 'oficina' : 'pared'], ext ? '#fff' : '#cfdbe8'); }
  } else if (v == 41) { G.box(a, 0, b, a + 1, .44, b + 1, '#3f6fa8'); G.box(a - .03, .44, b - .03, a + 1.03, .5, b + 1.03, '#f2f5f7'); G.cbox(a + .3, .5, b + .5, .22, .2, .05, '#22262e'); }
  else if (v == 43) {
    const e = estadioDe(a, b), h = alto(a + .5, b + .5); G.box(a, 0, b, a + 1, h, b + 1, (a + b) % 2 ? e.c : e.c2, h > 2 ? TILE.ladrillo : undefined);
    for (let k = 0; k < 2; k++) if (rnd(a, b, k + 3) < .72) { const X = a + .28 + k * .44, Z = b + .5, c = pickR([e.c, e.c2, '#fff', '#33363d'], rnd(a, b, k + 6)); G.cbox(X, h, Z, .2, .26, .16, c); G.cbox(X, h + .27, Z, .14, .15, .14, pickR(['#f0c8a0', '#c68a5e', '#7a4e32'], rnd(a, b, k + 8))); G.cbox(X, h + .4, Z, .15, .05, .15, pickR(['#15110f', '#6b3b1f', e.c], rnd(a, b, k + 11))); }
  } else if (v == 5) tree(G, a + .5, b + .5, 3);
  if (enR(a, b, 32, 90, 52, 104)) { G.top(a, b, a + 1, b + 1, 2.5, TILE.liso, '#eef2f5', true); G.top(a, b, a + 1, b + 1, 2.6, TILE.pared, '#dfe5ea'); if (a % 4 == 1 && b % 3 == 0) G.cbox(a + .5, 2.44, b + .5, 1, .04, .14, '#fff', TILE.ventanaLuz); for (const [s, at, o, k] of [[0, b + 1, a, b == 103], [1, b, a, b == 90], [2, a + 1, b, a == 51], [3, a, b, a == 32]]) if (k) G.wall(s, at + (s % 2 ? -.04 : .04), o, o + 1, 2.4, 2.75, undefined, '#1d4f8f'); }
}
const PROP = {
  cartel(G, x, z, v) { const S = SIGN[v.t], w = v.w / 2, H = v.w * .2; if (v.l == 'x') { G.box(x - .04, v.h, z - w, x + .04, v.h + H, z + w, '#333'); G.wall(2, x + .05, z - w, z + w, v.h, v.h + H, S); G.wall(3, x - .05, z - w, z + w, v.h, v.h + H, S); } else { G.box(x - w, v.h, z - .04, x + w, v.h + H, z + .04, '#333'); G.wall(0, z + .05, x - w, x + w, v.h, v.h + H, S); G.wall(1, z - .05, x - w, x + w, v.h, v.h + H, S); } },
  pista(G, x, z) { for (let k = -5; k < 6; k++) G.cbox(x, 0, z + k * 2.8, .18, .012, 1.5, '#f2f2f2'); for (const d of [-2.8, 2.8]) { G.cbox(x + d, 0, z, .1, .012, 30, '#f2f2f2'); for (let k = -5; k < 6; k++) G.cbox(x + d * 1.04, 0, z + k * 2.8, .1, .1, .1, '#fff', TILE.ventanaLuz); } },
  universidad(G, x, z) { const x0 = x - 6, z0 = z - 2; G.box(x0, 0, z0, x0 + 12, 2.95, z0 + 4, '#e8d9bb', TILE.pared); for (let k = 0; k < 12; k++) for (let n = 0; n < 3; n++) for (const s of [0, 1]) if (n || s || k < 4 || k > 7) G.wall(s, s ? z0 - .01 : z0 + 4.01, x0 + k, x0 + k + 1, .05 + n * .95, .95 + n * .95, TILE[n ? 'ventanaLuz' : 'ventana'], '#e8d9bb'); for (let k = 0; k < 2; k++) G.wall(0, z0 + 4.02, x - 1 + k, x + k, .15, 1.2, TILE.puerta, '#f3e6cc'); for (let k = 0; k < 6; k++) G.cbox(x - 2.5 + k, .15, z0 + 4.6, .2, 2.2, .2, '#fbf5e6'); for (let k = 0; k < 3; k++) G.box(x - 3.2 + k * .1, 0, z0 + 4, x + 3.2 - k * .1, .05 + k * .05, z0 + 5.2 - k * .15, '#d5c9b0'); G.box(x - 3, 2.35, z0 + 3.9, x + 3, 2.5, z0 + 4.9, '#f1e6cf'); G.quad([x - 3.1, 3.4, z0 + 4.72], [x + 3.1, 3.4, z0 + 4.72], [x, 4.5, z0 + 4.72], [x, 4.5, z0 + 4.72], [0, 0, 1], undefined, '#5a2430'); G.box(x0 - .1, 2.95, z0 - .1, x0 + 12.1, 3.1, z0 + 4.1, '#5a2430'); },
  torreControl(G, x, z) { G.cbox(x, 0, z, 1.7, 4, 1.7, '#e9edf2', TILE.pared); for (let k = 0; k < 4; k++) G.cbox(x, .6 + k * .9, z, 1.74, .18, 1.74, '#1d4f8f'); G.cbox(x, 4, z, 3, .15, 3, '#cfd6dd'); G.cbox(x, 4.15, z, 2.7, .85, 2.7, '#fff', TILE.oficinaLuz); G.cbox(x, 5, z, 3, .3, 3, '#1d4f8f'); G.cbox(x, 5.3, z, .06, 1.3, .06, '#d62828'); },
  manga(G, x, z) { for (let k = 0; k < 8; k++) G.cbox(x + 1.5 - k * .9, 0, z, .5, .012, .16, '#ffd23f'); },
  escaner(G, x, z) { for (const d of [-1.05, 1.05]) G.cbox(x - .1, 0, z + d, .25, 1.35, .14, '#5c6672'); G.cbox(x - .1, 1.3, z, .25, .2, 2.24, '#5c6672'); G.cbox(x + 2.2, 0, z - 2.2, 1.8, .4, .7, '#30353d'); G.cbox(x + 2.2, .4, z - 2.2, .8, .5, .74, '#8a95a1'); for (let k = 0; k < 2; k++) G.cbox(x + 1.6 + k * 1.3, .4, z - 2.2, .34, .18, .4, ['#e11d74', '#ffd23f'][k]); },
  asientos(G, x, z) { for (let k = -1; k < 2; k++) { G.cbox(x, .2, z + k * .3, .3, .05, .26, '#1d4f8f'); G.cbox(x + .15, .25, z + k * .3, .05, .28, .26, '#1d4f8f'); } G.cbox(x, 0, z, .06, .2, .9, '#777'); },
  luces(G, x, z) { G.cbox(x, 0, z, .16, 4.4, .16, '#8a95a1'); G.cbox(x, 4.3, z, 1, .5, 1, '#fff', TILE.ventanaLuz); },
  cancha(G, x, z, e) { const L = '#f4f7f0', q = (a, b, w, d) => G.cbox(x + a, 0, z + b, w, .012, d, L); q(0, -5, 16, .08); q(0, 5, 16, .08); q(0, 0, .08, 10); for (const s of [-1, 1]) { q(8 * s, 0, .08, 10); q(6 * s, 0, .08, 5); q(7 * s, 2.5, 2, .08); q(7 * s, -2.5, 2, .08); for (const d of [-1.5, 1.5]) G.cbox(x + 8.05 * s, 0, z + d, .08, 1, .08, '#fff'); G.cbox(x + 8.05 * s, .95, z, .08, .08, 3.08, '#fff'); for (let k = 0; k < 11; k++) G.cbox(x + 8.7 * s, 0, z - 1.5 + k * .3, .02, .95, .02, '#dfe6ea'); for (let k = 0; k < 4; k++) G.cbox(x + 8.7 * s, .05 + k * .28, z, .02, .02, 3, '#dfe6ea'); } for (let k = 0; k < 24; k++) { const a = k * .2618; q(Math.cos(a) * 1.5, Math.sin(a) * 1.5, .22, .08); } },
  sofa(G, x, z) { G.box(x - .4, 0, z - .45, x + .35, .25, z + .45, '#b5473f'); G.box(x - .4, .25, z - .45, x - .18, .55, z + .45, '#9a3a33'); G.box(x - .4, .25, z - .45, x + .35, .38, z - .33, '#8c352e'); G.box(x - .4, .25, z + .33, x + .35, .38, z + .45, '#8c352e'); },
  tele(G, x, z) { G.box(x - .2, 0, z - .38, x + .35, .26, z + .38, '#6b4528'); G.box(x - .15, .26, z - .28, x + .25, .7, z + .28, '#23252b'); G.wall(3, x - .16, z - .22, z + .22, .32, .65, TILE.oficinaLuz, '#9fe0ff'); },
  mesa(G, x, z) { G.cbox(x, .36, z, .62, .05, .62, '#c08a58'); for (const a of [-.25, .25]) for (const b of [-.25, .25]) G.cbox(x + a, 0, z + b, .05, .36, .05, '#7a5230'); G.cbox(x, .41, z, .16, .08, .16, '#e8e2d0'); G.mesh(ico, x, .52, z, .06, .06, .06, '#d62828'); },
  cama(G, x, z) { G.box(x - .45, 0, z - .5, x + .4, .18, z + .45, '#6b4528'); G.box(x - .42, .18, z - .48, x + .37, .28, z + .42, '#3f6fb5'); G.box(x - .4, .28, z + .1, x + .35, .35, z + .4, '#fff'); G.box(x - .45, 0, z + .42, x + .4, .6, z + .49, '#5a3a22'); },
  ropero(G, x, z) { G.box(x - .38, 0, z - .35, x + .1, .95, z + .35, '#7a4a28'); G.wall(2, x + .11, z - .3, z - .02, .06, .88, TILE.madera, '#9a6238'); G.wall(2, x + .11, z + .02, z + .3, .06, .88, TILE.madera, '#9a6238'); },
  inodoro(G, x, z) { G.cbox(x + .2, .2, z, .14, .3, .32, '#e8eef2'); G.cbox(x, 0, z, .3, .24, .26, '#fff'); G.cbox(x, .24, z, .34, .03, .3, '#dfe6ea'); },
  lavatorio(G, x, z) { G.cbox(x + .1, 0, z, .1, .36, .1, '#cfd8dd'); G.cbox(x + .08, .36, z, .36, .09, .44, '#fff'); G.wall(3, x + .38, z - .2, z + .2, .55, .92, TILE.liso, '#a9d4ee'); },
  fuente(G, x, z) { G.cbox(x, 0, z, 1.7, .22, 1.7, '#bdb6aa', TILE.pared); G.cbox(x, .221, z, 1.45, .02, 1.45, '#6fc3e8'); G.cbox(x, .2, z, .22, .55, .22, '#cfc8bc'); G.cbox(x, .7, z, .8, .08, .8, '#bdb6aa'); G.cbox(x, .781, z, .68, .01, .68, '#8fd6f2'); G.cbox(x, .78, z, .1, .2, .1, '#cfc8bc'); },
  banco(G, x, z) { for (const d of [-.09, 0, .09]) G.cbox(x, .22, z + d, .8, .03, .07, '#a8743c'); for (const h of [.33, .42]) G.cbox(x, h, z + .15, .8, .06, .03, '#a8743c'); for (const d of [-.32, .32]) { G.cbox(x + d, 0, z, .05, .22, .26, '#2d2f36'); G.cbox(x + d, .2, z + .16, .05, .3, .03, '#2d2f36'); } },
  arbusto(G, x, z, v) { const c = [['#3d7f3a', '#ff6fa8'], ['#8a9e2a', '#fff'], ['#2a7a6b', '#6cc2a4'], ['#a3453a', '#e08a52']][v]; G.mesh(ico, x, .24, z, .34, .3, .34, c[0]); G.mesh(ico, x + .18, .2, z + .12, .22, .2, .22, c[0]); for (let k = 0; k < 7; k++) G.cbox(x + Math.cos(k * 2.4) * .24, .36 + (k % 3) * .06, z + Math.sin(k * 2.4) * .24, .05, .05, .05, c[1]); },
  maceta(G, x, z) { G.cbox(x, 0, z, .3, .24, .3, '#b5653a'); G.cbox(x, .22, z, .35, .05, .35, '#8c4a28'); G.mesh(ico, x, .4, z, .15, .16, .15, '#45994a'); G.cbox(x, .52, z, .12, .1, .12, '#ffd23f'); G.cbox(x, .55, z, .05, .09, .05, '#d62828'); },
  sombrilla(G, x, z, c) { G.cbox(x, 0, z, .04, 1.05, .04, '#eee'); for (let k = 0; k < 10; k++) { const a = k * .6283, b = a + .6283; G.quad([x + Math.cos(a) * .7, .85, z + Math.sin(a) * .7], [x + Math.cos(b) * .7, .85, z + Math.sin(b) * .7], [x, 1.1, z], [x, 1.1, z], [0, 1, 0], undefined, k % 2 ? '#fff' : c); } G.cbox(x + .55, .01, z + .1, .4, .02, .9, c); G.cbox(x + .55, .03, z - .25, .34, .05, .16, '#fff'); },
  torre(G, x, z) { for (const a of [-.35, .35]) for (const b of [-.35, .35]) G.cbox(x + a, 0, z + b, .07, 1, .07, '#a8743c'); G.cbox(x, 1, z, .95, .07, .95, '#d62828'); for (const a of [-.42, .42]) for (const b of [-.42, .42]) G.cbox(x + a, 1.07, z + b, .04, .8, .04, '#eee'); G.cbox(x, 1.85, z, 1.1, .08, 1.1, '#d62828'); G.cbox(x, 1.2, z + .45, .9, .1, .04, '#fff'); for (let k = 0; k < 4; k++) G.cbox(x, .2 + k * .22, z + .42, .5, .04, .05, '#c08a58'); },
  cartelTren(G, x, z) { G.cbox(x, 0, z, .07, 1.3, .07, '#444'); const S = SIGN[z > 70 ? 'TREN CENTRO' : 'TREN PLAYA']; G.wall(3, x - .05, z - .9, z + .9, 1.1, 1.55, S, '#fff'); G.wall(2, x + .05, z - .9, z + .9, 1.1, 1.55, S, '#fff'); }
};

/* --- Sectores de 4x4 manzanas que se crean y se descartan alrededor del jugador --- */
const CH = 24, chunks = new Map(), glowTex = (() => { const c = mk(64, 64), q = c.getContext('2d'), k = q.createRadialGradient(32, 32, 0, 32, 32, 32); k.addColorStop(0, 'rgba(255,214,140,.85)'); k.addColorStop(.5, 'rgba(255,190,100,.25)'); k.addColorStop(1, 'rgba(255,180,90,0)'); q.fillStyle = k; q.fillRect(0, 0, 64, 64); return tex(c); })();
const matGlow = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const jit = (c, r) => { const h = hex(c), k = .9 + r * .2; return [h[0] * k, h[1] * k, h[2] * k]; };
function makeChunk(cx, cz) {
  if (cx >= 20 || cz >= 20) return makeChunkN(cx, cz);
  const G = new Geo(), Rd = new Geo(), L = new Geo(), full = [0, 0, 1, 1];
  const rd = (x0, z0, x1, z1, y) => Rd.top(x0, z0, x1, z1, y, [x0 / 6, 1 - z1 / 6, x1 / 6, 1 - z0 / 6]);
  for (let j = cz * 4; j < cz * 4 + 4; j++) for (let i = cx * 4; i < cx * 4 + 4; i++) {
    if (i < 0 || j < 0 || i > 79 || j > 79) continue;
    const X = 6 * i, Z = 6 * j;
    const D = distrito(i, j); if (i < 9 || j < 9 || !D && (i > 24 || j > 34) || enZ24(X + 3, Z + 3)) {                                       // verde, playa, pantano, muelle
      for (let b = Z; b < Z + 6; b++) for (let a = X; a < X + 6; a++) {
        const r = rnd(a, b);
        if (puente(a, b)) { celdaVia(G, a, b); continue; } if (sea(a, b)) { if (b == 39) G.quad([a, -.5, b], [a + 1, -.5, b], [a + 1, 0, b + 1], [a, 0, b + 1], [0, 1, 0], undefined, '#cdb67a'); continue; }
        if (pier(a, b) && b < 40) { G.top(a, b, a + 1, b + 1, .02, TILE.madera, jit('#a87848', r)); if (b % 3 == 0) for (const q of [92.05, 94.95]) if (a == 92 || a == 94) G.cbox(q, -.5, b + .5, .12, .95, .12, '#6b4a30'); if (a == 92 || a == 94) { const q = a == 92 ? 92.05 : 94.95; G.box(q - .02, .38, b, q + .02, .42, b + 1, '#c08a58'); } continue; }
        const sp = suelo(a, b); if (sp) { G.top(a, b, a + 1, b + 1, 0, TILE[sp[0]], jit(sp[1], r * .6 + .2)); solidoZona(G, a, b, r); continue; }
        const w = swamp(a, b), c = w ? (r < .3 ? '#3d6470' : '#557a48') : a >= 54 && b < 54 || isla(a, b) ? '#ecd9a0' : '#6aa84f';
        G.top(a, b, a + 1, b + 1, 0, TILE.pared, jit(pasto(c), r * r));
        if (c == '#6aa84f' && r > .6) for (let k = 0; k < 3; k++) { const gx = a + rnd(a, b, k + 1), gz = b + rnd(a, b, k + 4); G.quad([gx, 0, gz], [gx + .06, 0, gz], [gx + .05, .13, gz], [gx + .02, .13, gz], [0, 1, 0], undefined, r > .93 ? '#ffe36b' : pasto('#86c364')); }
        if (w && r > .75) for (let k = 0; k < 3; k++) G.cbox(a + .2 + k * .25, 0, b + r, .025, .35 + k * .1, .025, '#7f9a4a');
        if (g[b][a] == 5) tree(G, a + .5, b + .5, 3);
      }
      if (i == MUSEO[0] && j == MUSEO[1]) building(G, i, j, 62, 'MUSEO');
      if (j == 8 && i >= 9 && i % 2) palm(G, X + 2, 53.4);
      if (isla(X + 3, Z + 3) && (i + j) % 2) palm(G, X + 3, Z + 3);
      continue;
    }
    rd(X, Z, X + 6, Z + 6, 0);
    const inPlaza = i >= 10 && i <= 11 && (j == 12 || j == 13), inHome = (i == 12 || i == 13) && (j == 12 || j == 13);
    if (!inPlaza) {                                               // vereda elevada
      rd(X + 2.4, Z + 2.4, X + 6.6, Z + 6.6, .04); const c = '#8f887d', a = X + 2.4, b = Z + 2.4;
      G.wall(0, b + 4.2, a, a + 4.2, 0, .04, undefined, c); G.wall(1, b, a, a + 4.2, 0, .04, undefined, c); G.wall(2, a + 4.2, b, b + 4.2, 0, .04, undefined, c); G.wall(3, a, b, b + 4.2, 0, .04, undefined, c);
      for (const [lx, lz, d] of [[X + 2.62, Z + 2.62, -1], [X + 6.38, Z + 6.38, 1]]) if (!nearHome(lx, lz)) {        // farol
        G.cbox(lx, .04, lz, .05, 1.75, .05, '#2d3a36'); G.cbox(lx, .04, lz, .12, .14, .12, '#2d3a36'); G.cbox(lx + d * .16, 1.76, lz, .36, .04, .04, '#2d3a36'); G.cbox(lx + d * .3, 1.62, lz, .14, .14, .14, '#fff', TILE.ventanaLuz);
        L.top(lx + d * .3 - 1.5, lz - 1.5, lx + d * .3 + 1.5, lz + 1.5, .06, full); L.wall(0, lz, lx + d * .3 - .4, lx + d * .3 + .4, 1.3, 2.1, full); L.wall(2, lx + d * .3, lz - .4, lz + .4, 1.3, 2.1, full);
      }
    }
    if (inPlaza || inHome) continue; if (D && i - D.x0 / 6 >= 3 && i - D.x0 / 6 < 5 && j - D.y0 / 6 >= 3 && j - D.y0 / 6 < 5) { for (let b = Z; b < Z + 6; b++) for (let a = X; a < X + 6; a++) if (plazaM(a, b)) G.top(a, b, a + 1, b + 1, .05, TILE.pared, D.arena ? jit('#e6c98c', rnd(a, b)) : (a + b) % 2 ? '#ddd3bf' : '#cfc3ab'); continue; }
    const t = g[Z + 3][X + 3], t2 = g[Z + 3][X + 4];
    if (t == 5 || t2 == 5) {
      G.top(X + 3, Z + 3, X + 6, Z + 6, .05, TILE.pared, D?.arena ? '#e3c98f' : D ? '#69a850' : pasto('#69a850'));
      for (let b = 3; b < 6; b++) for (let a = 3; a < 6; a++) if (g[Z + b][X + a] == 5) tree(G, X + a + .5, Z + b + .5, 5);
    } else { const s = SH.find(q => q[0] == i && q[1] == j); building(G, i, j, t, s && s[3], D); }
  }
  const x0 = cx * CH, z0 = cz * CH;
  /* Plaza y casa: celda por celda */
  for (let b = Math.max(72, z0); b < Math.min(86, z0 + CH); b++) for (let a = Math.max(60, x0); a < Math.min(86, x0 + CH); a++) {
    const v = g[b][a], r = rnd(a, b);
    if (plaza(a, b)) { const path = a >= 65 && a <= 67 || b >= 77 && b <= 79; G.top(a, b, a + 1, b + 1, .05, TILE.pared, path ? jit('#d8c7a8', r) : jit(pasto('#69a850'), r)); if (v == 5) tree(G, a + .5, b + .5, 9); continue; }
    if (a < 74 || b < 74) continue;
    if (home(a, b)) G.top(a, b, a + 1, b + 1, .05, b > 78 && a > 78 ? TILE.oficina : TILE.madera, b > 78 && a > 78 ? '#eef4f8' : '#c08a58');
    if (a >= 82 && a < 84 && b < 78) G.top(a, b, a + 1, b + 1, .05, TILE.pared, '#a9a59b');
    const casaCell = v == 6 || v == 13 || v == 12, HH = 1.15;
    for (let s = 0; s < 4 && v; s++) {
      const [da, db] = [[0, 1], [0, -1], [1, 0], [-1, 0]][s], nb = g[b + db][a + da], at = [b + 1, b, a + 1, a][s], o = s < 2 ? a : b;
      if (casaCell ? nb == 6 : nb == v) continue;
      if (v == 6) { const c = (s > 1 ? b : a) % 3, inn = home(a + da, b + db); G.wall(s, at, o, o + 1, .04, HH, TILE[c == 0 ? 'casaVentana' : c == 1 && inn ? 'casaCuadro' : 'casa'], inn ? '#f3e2c4' : casaC); }
      else if (v >= 2 && v <= 4) for (let n = 0; n < v; n++) G.wall(s, at, o, o + 1, .04 + n * F, .04 + n * F + F, TILE[n ? 'ventanaLuz' : 'firma' + (a + b) % 4], ['#3fa0b0', '#c25a6e', '#e0a33e'][v - 2]);
    }
    if (v >= 2 && v <= 4) G.box(a, .04 + v * F - .02, b, a + 1, .04 + v * F, b + 1, '#f1e9d8');
    if (v == 12) for (let k = 0; k < 5; k++) { const h = .25 + rnd(a, b, k) * .55; g[b][a - 1] == 6 || g[b][a + 1] == 6 ? G.box(a + k * .2, .04, b + .3, a + k * .2 + .2, h, b + .7, '#c0664a', TILE.ladrillo) : G.box(a + .3, .04, b + k * .2, a + .7, h, b + k * .2 + .2, '#c0664a', TILE.ladrillo); G.cbox(a + rnd(a, b, k + 9), .04, b + rnd(a, b, k + 19), .14, .09, .1, '#b0573f'); }
    if (a <= 81 && b <= 81) { G.top(a, b, a + 1, b + 1, HH, TILE.madera, '#f4ead6', true); G.top(a - .001, b, a + 1, b + 1, HH + .16, TILE.madera, '#b5523a'); }
    else if (a >= 82 && a <= 84 && b <= 78) { G.top(a, b, a + 1, b + 1, HH, TILE.liso, '#8f9aa5', true); G.top(a, b, a + 1, b + 1, HH + .08, TILE.pared, '#8f9aa5'); }
  }
  if (cx == 3 && cz == 3) { casaAfuera(G);  for (const q of [[73.8, 73.8, 82.2, 74], [73.8, 82, 82.2, 82.2], [73.8, 73.8, 74, 82.2], [82, 73.8, 82.2, 82.2]]) G.box(q[0], 1.12, q[1], q[2], 1.33, q[3], '#8c3f2c'); G.cbox(77.5, 1.08, 76.5, .5, .06, .5, '#fff', TILE.ventanaLuz); G.cbox(76, 1.08, 80, .4, .06, .4, '#fff', TILE.ventanaLuz); }
  for (const f of [...FU, ...DE]) if (f.x >= x0 && f.x < x0 + CH && f.y >= z0 && f.y < z0 + CH) PROP[f.kind](G, f.x, f.y, f.v);
  /* Vías y andenes */
  if (97.5 >= x0 && 97.5 < x0 + CH) for (let b = Math.max(z0, 54); b < Math.min(z0 + CH, 87); b++) { G.cbox(97.2, .0, b + .5, .05, .05, 1, '#9aa0a8'); G.cbox(97.8, 0, b + .5, .05, .05, 1, '#9aa0a8'); for (const k of [.2, .7]) G.cbox(97.5, 0, b + k, .95, .025, .16, '#5a4030'); }
  for (const [sx, sz] of STA) if (sx >= x0 && sx < x0 + CH && sz >= z0 && sz < z0 + CH) { G.cbox(sx - 1.1, 1.5, sz, 1, .06, 3, '#1f4fbf'); for (const d of [-1.3, 1.3]) G.cbox(sx - 1.4, 0, sz + d, .06, 1.5, .06, '#444'); }
  const out = new THREE.Group(); for (const [q, m, sh] of [[G, matCity, 1], [Rd, matRoad, 0], [L, matGlow, 0]]) if (q.i.length) { const o = q.build(m); o.castShadow = !!sh; if (m == matGlow) { o.receiveShadow = false; o.renderOrder = 3; } out.add(o); }
  scene.add(out); return out;
}
let viewR = 3;
function updateChunks(x, z, all) {
  const cx = Math.floor(x / CH), cz = Math.floor(z / CH), want = [];
  for (let b = -viewR; b <= viewR; b++) for (let a = -viewR; a <= viewR; a++) { const X = cx + a, Z = cz + b; if (X >= 0 && Z >= 0 && X < 375 && Z < 375 && !chunks.has(X + ',' + Z)) want.push([Math.hypot((X + .5) * CH - x, (Z + .5) * CH - z), X, Z]); }
  want.sort((m, n) => m[0] - n[0]);
  for (const [d, X, Z] of all ? want.filter(w => w[0] < 45) : want.slice(0, viaj8 ? 4 : 1)) chunks.set(X + ',' + Z, makeChunk(X, Z));
  for (const [k, o] of chunks) { const [X, Z] = k.split(',').map(Number); if (Math.abs(X - cx) > viewR + 1 || Math.abs(Z - cz) > viewR + 1) { o.traverse(m => m.geometry?.dispose()); scene.remove(o); chunks.delete(k); } }
}

/* --- Cielo, sierras y mar --- */
const skyU = { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sun: { value: new THREE.Vector3(0, 1, 0) }, night: { value: 0 }, rain: { value: 0 }, t: { value: 0 }, sunC: { value: new THREE.Color() } };
const NOISE = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
const skyM = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 20), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
  vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 v;uniform vec3 top,bot,sun,sunC;uniform float night,rain,t;${NOISE}
  void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(bot,top,pow(clamp(y*1.7,0.,1.),.6));
  float s=max(dot(d,normalize(sun)),0.);c+=sunC*(pow(s,900.)*4.+pow(s,24.)*.22+pow(s,5.)*.1)*(1.-rain*.9);
  vec2 q=d.xz/(d.y+.12)*1.3;float st=step(.9965,h(floor(d.xz/(d.y+.3)*110.)));c+=st*night*(1.-rain)*smoothstep(.05,.3,y)*.9;
  float n=ns(q+t*.012)*.55+ns(q*2.3-t*.01)*.28+ns(q*5.1)*.17;float cl=smoothstep(mix(.56,.28,rain),.8,n)*smoothstep(.02,.22,y)*step(night,1.5);
  c=mix(c,mix(mix(vec3(1.),bot,.25),vec3(.42,.46,.52),rain)*mix(1.,.16,night),cl*.85);
  float a=atan(d.z,d.x);float m=.085+.034*sin(3.*a)+.024*sin(7.*a+1.)+.009*sin(23.*a)+.004*sin(61.*a);float m2=.045+.02*sin(5.*a+2.)+.008*sin(17.*a);
  float land=smoothstep(-.35,-.05,d.z+.15);if(d.y<m*land){vec3 mc=mix(vec3(.36,.44,.6),bot,.45)*mix(1.,.3,night);c=mc;}
  if(d.y<m2*land)c=mix(vec3(.25,.42,.3),bot,.4)*mix(1.,.3,night);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }` })); skyM.renderOrder = -1; skyM.frustumCulled = false; scene.add(skyM);
const seaU = { t: skyU.t, fogC: { value: new THREE.Color() }, sun: skyU.sun, sunC: skyU.sunC, lum: { value: 1 }, cam: { value: new THREE.Vector3() } };
const seaM = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2).translate(304, -.07, 150), new THREE.ShaderMaterial({
  uniforms: seaU, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader: `varying vec3 w;uniform float t,lum;uniform vec3 fogC,sun,sunC,cam;${NOISE}
  void main(){vec2 p=w.xz;float a=ns(p*.9+vec2(t*.35,t*.25)),b=ns(p*2.3-vec2(t*.4,-t*.3)),k=ns(p*6.+t*.6);float D=distance(cam,w);
  vec3 c=mix(vec3(.02,.20,.42),vec3(.05,.50,.62),smoothstep(12.,39.,w.z));c+=(a*.5+b*.35-.4)*.16;c+=smoothstep(.72,.8,b*.6+k*.45)*.22*exp(-D*.04);
  float edge=w.z-39.1-sin(t*.7+w.x*.25)*.28-a*.5;c=mix(c,vec3(.92,.97,1.),smoothstep(-.45,0.,edge)*step(w.z,40.5)*.85);
  vec3 n=normalize(vec3(a-b,2.2,b-k)),r=reflect(normalize(w-cam),n);c+=sunC*pow(max(dot(r,normalize(sun)),0.),60.)*.8;
  c*=lum;c=mix(c,fogC,smoothstep(26.,120.,D));gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }` })); scene.add(seaM);

/* Hora del día: [hora, cenit, horizonte, luz, intensidad, ambiente, noche] */
const DAY = [[0, '#050a22', '#1b2750', '#8fa8ff', .7, 1.05, 1], [4.8, '#0a1230', '#2a3566', '#8fa8ff', .7, 1.05, 1], [6.3, '#4a63b0', '#ffb27a', '#ffb884', 1.5, .9, .35], [8.5, '#2f7fd6', '#c9e6f7', '#fff0d4', 2.9, 2.3, 0], [16.5, '#2f7fd6', '#d4e9f5', '#ffeccb', 2.9, 2.3, 0], [18.8, '#43377e', '#ff8248', '#ffa066', 2.2, 1.7, .3], [20.6, '#0a1130', '#33346a', '#8fa8ff', .7, 1.1, 1], [24, '#050a22', '#1b2750', '#8fa8ff', .7, 1.05, 1]];
const cA = new THREE.Color(), cB = new THREE.Color(), grey = new THREE.Color('#8b939e');
let night = 0, rainK = 0;
function daylight(tm, raining, dt, px, pz, inside) {
  let k = 0; while (DAY[k + 1][0] < tm) k++; const A = DAY[k], B = DAY[k + 1], f = (tm - A[0]) / (B[0] - A[0]), mix = (i, o) => o.copy(cA.set(A[i])).lerp(cB.set(B[i]), f), num = i => A[i] + (B[i] - A[i]) * f;
  rainK += ((raining ? 1 : 0) - rainK) * Math.min(1, dt * .8); night = num(6);
  mix(1, skyU.top.value).lerp(cA.copy(grey).multiplyScalar(.55 - night * .45), rainK * .8); mix(2, skyU.bot.value).lerp(cA.copy(grey).multiplyScalar(1 - night * .8), rainK * .8);
  mix(3, sun.color); sun.intensity = num(4) * (1 - rainK * .65); hemi.intensity = num(5) * (inside ? 1.35 : 1); hemi.color.copy(skyU.bot.value).lerp(cA.set('#fff'), .5);
  const day = tm > 5.6 && tm < 19.8, q = day ? (tm - 5.6) / 14.2 : .35, a = q * Math.PI; skyU.sun.value.set(Math.cos(a), Math.sin(a) * .8 + .12, -.45).normalize();
  skyU.sunC.value.copy(sun.color).multiplyScalar(day ? 1 : .35); skyU.night.value = night; skyU.rain.value = rainK; skyU.t.value += dt;
  const s = 34 / 2048, X = Math.round(px / s) * s, Z = Math.round(pz / s) * s; sun.target.position.set(X, 0, Z); sun.position.set(X, 0, Z).addScaledVector(skyU.sun.value, 40);
  scene.fog.color.copy(skyU.bot.value); scene.fog.near = 22 - rainK * 12; scene.fog.far = 74 - rainK * 22;
  matCity.emissiveIntensity = Math.max(night, rainK * .4) * 1.3; matGlow.opacity = night * .8;
  seaU.fogC.value.copy(skyU.bot.value); seaU.lum.value = 1 - night * .75 - rainK * .2;
}
/* Lluvia */
const rainG = new THREE.BufferGeometry(); { const a = []; for (let k = 0; k < 900; k++) { const x = (rnd(k, 1) - .5) * 16, y = rnd(k, 2) * 9, z = (rnd(k, 3) - .5) * 16; a.push(x, y, z, x - .03, y + .32, z); } rainG.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); }
const rainM = [0, 1].map(() => { const l = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: '#cfe0f5', transparent: true, opacity: 0, fog: false })); l.frustumCulled = false; scene.add(l); return l; });
function mueveMar(x, y) { seaM.position.set(x > 400 || y > 400 ? x - 304 : 0, 0, x > 400 || y > 400 ? y - 150 : 0); }
function drawRain(t, inside) { rainM.forEach((l, i) => { l.visible = rainK > .02 && !inside; l.material.opacity = rainK * .5; l.position.set(camera.position.x, camera.position.y - 5 + 9 * i - (t * 11) % 9, camera.position.z); }); }
