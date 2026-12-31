/* ===== VERSIÓN 8: edificios de ciudad grande, terminal de trenes y la casa por afuera ===== */
let viaj8 = null, casaC = '#f2c27a';
for (const s of [[11, 14, 60, 'CINE', 'Cine'], [18, 15, 61, 'BATIDOS', '', 'Barcelona Batidos'], [...MUSEO, 62, 'MUSEO', '', 'Museo de Ciencias'], [18, 16, 63, 'ELECTRO CUBO', '', 'Electrodomésticos'], [14, 15, 64, 'SHOPPING', '', 'Shopping'], [19, 15, 65, 'HOTEL', '', 'Hotel'], [21, 15, 66, 'BIBLIOTECA', '', 'Biblioteca'], [20, 15, 67, 'TEATRO', '', 'Teatro'], [19, 16, 68, 'FARMACIA', '', 'Farmacia'], [10, 16, 69, 'NAFTA', '', 'Estación de servicio'], [14, 16, 70, 'MUNICIPIO', '', 'Municipalidad'], [22, 23, 71, 'TRENES', '', 'Terminal de trenes'], [20, 16, 72, 'ACUARIO', '', 'Acuario']]) { const k = SH.findIndex(q => q[0] == s[0] && q[1] == s[1]); if (k >= 0) SH.splice(k, 1); SH.push(s); NEW.push(s); block(s[0], s[1], s[2]); }
/* El museo está pegado a la universidad: se limpia el terreno de alrededor */
for (let b = 66; b < 75; b++) for (let a = 48; a < 54; a++) if (g[b][a] != 62) g[b][a] = 0; for (let k = FU.length - 1; k >= 0; k--) if (FU[k].kind == 'arbusto' && enR(FU[k].x, FU[k].y, 48, 66, 54, 75)) FU.splice(k, 1);
Object.assign(PISOS, { 60: 3, 61: 1, 62: 3, 63: 2, 64: 4, 65: 9, 66: 3, 67: 3, 68: 2, 69: 1, 70: 4, 71: 2, 72: 2 });
/* Vía y andén de la ciudad original */
pinta(129, 147, 150, 150, 0); for (let k = SH.length - 1; k >= 0; k--) if (SH[k][1] == 24 && SH[k][0] > 20) SH.splice(k, 1); deco('anden', 136.5, 148.5);
/* Electrodomésticos: [clave, nombre, precio, x, y dentro de casa] */
const ELEC = [['heladera', 'Heladera', 80, 80.5, 76.4], ['lava', 'Lavarropas', 70, 83.5, 77.5], ['micro', 'Microondas', 40], ['aire', 'Aire acondicionado', 90], ['compu', 'Computadora', 110, 75.4, 77.2], ['musica', 'Equipo de música', 60, 77.5, 80.6], ['robot', 'Aspiradora robot', 65]]; let elec = {};
function rehaceCasa() { for (let k = FU.length - 1; k >= 0; k--) if (FU[k].kind == 'elec') FU.splice(k, 1); for (const [k, , , x, y] of ELEC) if (elec[k] && x) add('elec', x, y, k); const o = chunks.get('3,3'); if (o) { o.traverse(m => m.geometry?.dispose()); scene.remove(o); chunks.set('3,3', makeChunk(3, 3)); } }
/* Tejado, chimenea, canteros y buzón */
function casaAfuera(G) {
  const X0 = 73.6, X1 = 82.4, A = 1.33, C = 2.63, t = '#b5452e'; for (const s of [-1, 1]) { const z = 78 + s * 4.4; for (let k = 0; k < 6; k++) { const q = k / 6, w = (k + 1) / 6, y0 = A + (C - A) * q, y1 = A + (C - A) * w, z0 = z - s * 4.4 * q, z1 = z - s * 4.4 * w, c = k % 2 ? t : '#a33c27', L = [[X0, y0 + .03, z0], [X1, y0 + .03, z0], [X1, y1 + .03, z1], [X0, y1 + .03, z1]]; G.quad(...(s > 0 ? L : [L[1], L[0], L[3], L[2]]), [0, .96, s * .28], TILE.madera, c); } }
  for (const [x, n] of [[74, -1], [82, 1]]) G.quad(...(n > 0 ? [[x, A, 82], [x, A, 74], [x, C, 78], [x, C, 78]] : [[x, A, 74], [x, A, 82], [x, C, 78], [x, C, 78]]), [n, 0, 0], undefined, casaC);
  G.cbox(80, 1.9, 79.6, .5, 1.2, .5, '#8e4a32', TILE.ladrillo); G.cbox(80, 3.1, 79.6, .62, .1, .62, '#e8e0d0'); for (const x of [75.5, 80.5]) { G.cbox(x, .28, 73.88, .9, .18, .22, '#8a5a2e', TILE.madera); for (let k = 0; k < 6; k++) G.cbox(x - .36 + k * .145, .46, 73.88, .1, .12, .1, ['#ff5a7d', '#ffd23f', '#fff', '#e23b2e'][k % 4]); }
  G.cbox(82.6, 0, 73.7, .08, .6, .08, '#6b4528'); G.cbox(82.6, .6, 73.7, .24, .2, .34, '#d62828'); G.cbox(78, 1.05, 73.93, .7, .16, .04, '#1d4f8f');
  if (elec.micro) { G.cbox(80.5, .5, 77.4, .34, .2, .26, '#e8ecef'); G.cbox(80.32, .54, 77.4, .02, .12, .16, '#1b1b22'); } if (elec.aire) { G.cbox(78, .86, 77.86, .9, .2, .16, '#f8fafb'); G.cbox(78, .88, 77.77, .8, .03, .02, '#5a6472'); }
}
