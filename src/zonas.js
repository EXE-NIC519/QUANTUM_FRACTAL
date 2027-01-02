/* ===== ZONAS NUEVAS: aeropuerto, universidad y estadios (al oeste de la ciudad) =====
   Celdas: 40 pared de terminal, 41 mostrador, 42 universidad, 43 tribuna, 44 barrera, 45 torre de control */
const enR = (a, b, x0, y0, x1, y1) => a >= x0 && a < x1 && b >= y0 && b < y1;
/* Manzanas ocupadas por la granja, la central de fusión y las salas interiores (versión 24) */
const Z24 = [[108, 162, 138, 186], [108, 186, 126, 198], [54, 180, 84, 204]], enZ24 = (a, b) => b >= 162 && b < 204 && a >= 54 && a < 138 && Z24.some(r => enR(a, b, ...r));
const pinta = (x0, y0, x1, y1, v) => { for (let b = y0; b < y1; b++) for (let a = x0; a < x1; a++) g[b][a] = v; };
const EST = [{ n: 'EL LADRILLO', x0: 28, y0: 112, c: '#d8402a', c2: '#fff3da' }, { n: 'LA MUZZA', x0: 28, y0: 136, c: '#2f66d0', c2: '#ffd23f' }].map(e => ({ ...e, x1: e.x0 + 24, y1: e.y0 + 18, cx: e.x0 + 12, cy: e.y0 + 9, b: { x: e.x0 + 12, y: e.y0 + 9, wx: 0, wy: 0 } }));
pinta(4, 63, 28, 156, 0); pinta(27, 63, 54, 156, 0);
for (const [a, b] of [[31, 73], [31, 79], [53, 82], [30, 85], [53, 88], [53, 107], [30, 109], [53, 133], [35, 133], [46, 133], [6, 70], [5, 95], [6, 120], [5, 140], [19, 120], [18, 130], [35, 78], [49, 78], [35, 73], [49, 73]]) g[b][a] = 5;
for (let k = FU.length - 1; k >= 0; k--) if (enR(FU[k].x, FU[k].y, 4, 63, 54, 156)) FU.splice(k, 1);
/* Terminal: x 32-52, y 90-104 */
for (let b = 90; b < 104; b++) for (let a = 32; a < 52; a++) g[b][a] = a == 32 || a == 51 || b == 90 || b == 103 || a == 44 || a == 40 ? 40 : 0;
for (const a of [32, 40, 44, 51]) for (const b of a == 51 ? [96, 97, 98] : [96, 97]) g[b][a] = 0;
pinta(46, 92, 49, 93, 41); pinta(46, 101, 49, 102, 41); g[95][42] = 41; pinta(34, 92, 38, 93, 41);
pinta(29, 106, 32, 109, 45);
/* Universidad y tribunas */
pinta(36, 66, 48, 70, 42);
for (const e of EST) for (let b = e.y0; b < e.y1; b++) for (let a = e.x0; a < e.x1; a++) { const d = Math.min(a - e.x0, e.x1 - 1 - a, b - e.y0, e.y1 - 1 - b); if (d < 3 && !(b < e.y0 + 3 && a >= e.x0 + 11 && a < e.x0 + 14)) g[b][a] = 43; }
const estadioDe = (a, b) => EST.find(e => enR(a, b, e.x0, e.y0, e.x1, e.y1));
/* La puerta de casa arranca como puerta: si no, el dibujo la tapa con una pared */
g[74][77] = g[74][78] = 13;

/* Techos: lugares donde se puede estar adentro */
const TECHO = [{ r: [74, 74, 82, 82], h: 1.33 }, { r: [82, 74, 85, 79], h: 1.23 }, { r: [32, 90, 52, 104], h: 2.6, t: 1 }];
const techo = (x, y) => TECHO.find(t => enR(x, y, ...t.r));
/* Altura de lo sólido, para saltar, aterrizar en terrazas y que la cámara no se meta en las paredes */
const F = .85, rnd = (a, b, k = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const PISOS = { 7: 2, 8: 2, 14: 3, 15: 2, 16: 5, 17: 6, 18: 2, 19: 2, 20: 3, 21: 2, 22: 2, 23: 2, 24: 3, 25: 2, 26: 3 };
const pisos = (i, j, t) => { const d = distrito(i, j); return d && !PISOS[t] ? d.f0 + (rnd(i, j, 1) * (d.f1 + 1) | 0) : pisos0(i, j, t); };
const pisos0 = (i, j, t) => PISOS[t] || (t == 10 ? 6 + (rnd(i, j, 1) * 4 | 0) : t == 11 ? 2 : 2 + (rnd(i, j, 1) * 3.3 | 0));
function alto(x, y) {
  const a = x | 0, b = y | 0, v = cell(x, y); if (!v) return 0; if (v == 5) return 1.5; if (v == 1) return 99; if (v == 6 || v == 12 || v == 13) return 1.33;
  if (v == 80) return roca5(a, b) * .85; if (ALTC[v]) return ALTC[v]; if (v == 50) return colB2(a, b).length; if (v == 51) return 2.1; if (v == 40) return 2.6; if (v == 41) return .5; if (v == 44) return 1.1; if (v == 42) return 3.1; if (v == 45) return 5.4; if (v == 46) return isla(x, y)?.h ?? 4; if (v == 48) return 1; if (v == 47) return sala(x, y)?.h ?? 2;
  if (v == 43) { const e = estadioDe(x, y), d = Math.min(a - e.x0, e.x1 - 1 - a, b - e.y0, e.y1 - 1 - b); return [2.1, 1.4, .7][d]; }
  const i = a / 6 | 0, j = b / 6 | 0; if ((i == 12 || i == 13) && (j == 12 || j == 13)) return v * F + .04;  return pisos(i, j, v) * F + (v == 11 ? .5 : .14);
}
/* Techo a dos aguas de la casa: se puede caminar por arriba */
const tejado = (x, y) => enR(x, y, 74, 74, 82, 82) ? Math.max(0, 1 - Math.abs(y - 78) / 4.4) * 1.3 : 0;
const apoyo = (x, y, z) => { const t = techo(x, y); if (t) return z >= t.h - .25 ? t.h + tejado(x, y) : 0; return cell(x, y) ? alto(x, y) : 0; };
const tapado = (x, y, z) => { const t = techo(x, y); if (t && z >= t.h - .25) return false; return cell(x, y) && z < alto(x, y) - .06; };

/* Pista, plataforma, senderos y canchas: [textura, color] */
function suelo(a, b) {
  if (enVilla(a, b)) return ['pared', b >= 70 && b < 75 && a >= 6 && a < 29 ? b % 2 ? '#c4553a' : '#b54a32' : (a + b) % 2 ? '#d9cfb8' : '#cfc4aa']; if (enR(a, b, 45, 9, 53, 35)) return ['pared', (a + b) % 2 ? '#74bd52' : '#6cb24a']; if (enR(a, b, 14, 356, 26, 368)) return ['pared', (a + b) % 2 ? '#a3a6ac' : '#999ca3'];
  if (enGamer(a, b)) return enTB(a, b) ? ['pared', (a + b) % 2 ? '#74bd52' : '#6cb24a'] : b > 25 ? ['pared', (a + b) % 2 ? '#dcd3ee' : '#cdc1e6'] : undefined;
  if (enMarte(a, b)) return ['pared', enR(a, b, 14, 434, 26, 446) ? (a + b) % 2 ? '#c98a62' : '#c08058' : ['#b5603a', '#ad5934', '#bb6840'][(a * 7 + b * 3) % 3]]; if (enLuna(a, b)) return ['pared', '#8f9298']; if (enR(a, b, 14, 41, 43, 61)) return ['pared', a < 32 && b > 41 ? '#9a9ca0' : '#b4b0a6'];
  if (b >= 158 && a < 54) { const s = sala(a, b); return s && ['pared', s.piso[(a + b) % 2]]; }
  if (enZ24(a, b)) { const s = sala(a, b); if (s) return ['pared', s.piso[(a + b) % 2]]; if (enR(a, b, ...Z24[1])) return ['pared', (a + b) % 2 ? '#b9bec6' : '#aeb4bd']; if (!enR(a, b, ...Z24[0])) return ['pared', pasto((a + b) % 2 ? '#69a850' : '#6aa84f')]; const u = a - Z24[0][0], v = b - Z24[0][1]; return ['pared', u > 13 && u < 16 || v > 11 && v < 13 || v > 5 && v < 8 && u < 16 ? (a + b) % 2 ? '#c9a777' : '#c2a06f' : u > 15 && v > 12 && v < 18 ? '#8a6038' : pasto((a + b) % 2 ? '#69a850' : '#6aa84f')]; }
  if (enR(a, b, 10, 80, 16, 152)) return ['pared', '#4a4b52']; if (enR(a, b, 16, 84, 32, 104) || enR(a, b, 21, 104, 26, 146) || enR(a, b, 16, 141, 26, 146)) return ['pared', '#a5a39c'];
  if (enR(a, b, 32, 90, 52, 104)) return ['pared', (a + b) % 2 ? '#e6e2da' : '#d5d0c6']; if (enR(a, b, 52, 95, 54, 100) || enR(a, b, 50, 72, 54, 75)) return ['pared', '#8d8a85'];
  if (enR(a, b, 36, 66, 48, 70) || enR(a, b, 40, 70, 44, 81) || enR(a, b, 34, 72, 50, 75)) return ['pared', '#d8c7a8'];
  if (enR(a, b, 48, 66, 54, 72)) return ['pared', (a + b) % 2 ? '#e6e2da' : '#d5d0c6'];
  for (const e of EST) { if (enR(a, b, e.x0 + 3, e.y0 + 3, e.x1 - 3, e.y1 - 3)) return ['pared', (a - e.x0) / 2 % 2 < 1 ? '#4fa046' : '#5fb054']; if (enR(a, b, e.x0, e.y0, e.x1, e.y1) || enR(a, b, e.x0 + 10, e.y0 - 3, e.x0 + 15, e.y0)) return ['pared', '#b9b1a5']; }
}
/* Decoración sin colisión */
const DE = [], deco = (kind, x, y, v) => DE.push({ kind, x, y, v });
for (const [t, x, y, h, l, w] of [['AEROPUERTO', 52.1, 97.5, 2.75, 'x', 5], ['AEROPUERTO', 31.9, 97, 2.75, 'x', 5], ['VENTA DE PASAJES', 47.5, 92.1, 1.45, 'z', 2.6], ['CHECK-IN', 47.5, 101.9, 1.45, 'z', 2.2], ['SEGURIDAD', 45.1, 97, 1.6, 'x', 2.2], ['MIGRACIONES', 41.1, 97, 1.6, 'x', 2.2], ['EMBARQUE', 33.1, 97, 1.6, 'x', 2.2], ['FREE SHOP', 36, 92.1, 1.45, 'z', 2.4], ['UNIVERSIDAD', 42, 70.75, 2.45, 'z', 5]]) deco('cartel', x, y, { t, h, l, w });
for (const e of EST) { deco('cancha', e.cx, e.cy, e); deco('cartel', e.cx + .5, e.y0 - .1, { t: e.n, h: 2.2, l: 'z', w: 5 }); for (const [a, b] of [[e.x0, e.y0], [e.x1, e.y0], [e.x0, e.y1], [e.x1, e.y1]]) deco('luces', a, b); }
deco('pista', 13, 100); deco('pista', 13, 130); deco('universidad', 42, 68); deco('torreControl', 30.5, 107.5); deco('manga', 30, 97);
deco('escaner', 43.6, 97); for (const y of [93.5, 94.5, 99.5, 100.5]) { add('asientos', 35.5, y); add('asientos', 38, y); }
for (const [x, y] of [[41, 78], [45.5, 73.5], [38.5, 73.5]]) add('banco', x == 41 ? 39.3 : x, y + .8);
/* Personal: posición y aspecto */
const STAFF = [[47.5, 91.6, 'ventas'], [46.6, 102.5, 'checkin'], [48.2, 102.5, 'checkin'], [43.1, 98.6, 'segu'], [42.6, 94.4, 'migra'], [33.4, 98.6, 'puerta'], [36, 91.6, 'shop'], [35.5, 94, 'viajero'], [38, 100.2, 'viajero'], [49.3, 99.5, 'viajero'], [45, 76.5, 'alumno'], [39.5, 72.2, 'alumno'], [43.5, 71.4, 'profe'], [24.6, 99.6, 'pista']].map(([x, y, r], i) => ({ x, y, r, i, a: y > 100 ? -1.57 : 1.57 }));
/* Recorrido obligatorio del aeropuerto */
const AIR = [['Comprá el pasaje', 47.5, 93.6], ['Hacé el check-in', 47.5, 100.4], ['Pasá por seguridad', 45.6, 97], ['Pasá por Migraciones', 41.8, 97], ['Esperá en la sala de embarque', 36.8, 97], ['Presentate en la puerta', 33.7, 97], ['Subí al avión', 25.4, 97]];
const barreras = paso => { for (const [a, min] of [[44, 3], [40, 4], [32, 6]]) g[96][a] = g[97][a] = paso >= min ? 0 : 44; };
barreras(0);
/* ¿Cruza mal? En la calzada y fuera de la senda peatonal */
function infraccion(x, y) { if (sea(x, y) || plazaM(x, y) || lejos(x, y) && !distrito(x / 6 | 0, y / 6 | 0) || x < 54.6 || y < 54.6 || plaza(x, y) || nearHome(x, y)) return false; const u = x % 6, v = y % 6, c = q => q > .62 && q < 2.38, s = q => q > 2.3 && q < 3.3; return c(u) && !s(v) || c(v) && !s(u); }
