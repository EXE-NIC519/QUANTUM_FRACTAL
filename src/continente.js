/* ===== DIBUJO DEL CONTINENTE: rutas, vías, puentes, campo y ciudades ===== */
function riel(G, a, b, ew) { const c = ew ? b + .5 : a + .5; for (const d of [-.3, .3]) ew ? G.cbox(a + .5, .05, c + d, 1, .06, .06, '#aab2ba') : G.cbox(c + d, .05, b + .5, .06, .06, 1, '#aab2ba'); for (const k of [.25, .75]) ew ? G.cbox(a + k, .03, c, .18, .03, 1.1, '#5a4030') : G.cbox(c, .03, b + k, 1.1, .03, .18, '#5a4030'); }
/* Una celda de ruta o vía, con baranda y pilares si abajo hay agua */
function celdaVia(G, a, b) {
  const viejo = !enP(a, b), r1 = viejo ? b >= 150 && b < 153 && a >= 150 || a < 93 : ruta5(a, b), ew = md(b - 150, 240) < 3 && a >= (viejo ? 150 : 0), ns = md(a - 90, 240) < 3, agua = viejo || relieve(a, b) < .37;
  if (viejo && a >= 276 && a < 288 && b < 153) return; G.top(a, b, a + 1, b + 1, .02, TILE.pared, r1 ? '#4b4b53' : '#8a8178');
  if (r1) { if (ew && !ns && md(b - 150, 240) == 1 && a % 2) G.top(a, b + .46, a + 1, b + .54, .03, undefined, '#ecc94b'); if (ns && !ew && md(a - 90, 240) == 1 && b % 2) G.top(a + .46, b, a + .54, b + 1, .03, undefined, '#ecc94b'); }
  if (md(b - 147, 240) == 1 && (!viejo || a >= 129)) riel(G, a, b, 1); if (!viejo && md(a - 87, 240) == 1) riel(G, a, b, 0);
  if (agua) for (const [x, y] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (sea(a + x, b + y)) { x ? G.box(a + (x > 0 ? .92 : 0), -.5, b, a + (x > 0 ? 1 : .08), .34, b + 1, '#c9c4b8') : G.box(a, -.5, b + (y > 0 ? .92 : 0), a + 1, .34, b + (y > 0 ? 1 : .08), '#c9c4b8'); if ((a + b) % 12 == 0) G.cbox(a + .5 + x * .3, -.5, b + .5 + y * .3, .3, 2.6, .3, '#d62828'); }
}
const pino = (G, x, z, s) => { G.cbox(x, 0, z, .14, .5 * s, .14, '#5a4030'); for (let k = 0; k < 3; k++) prisma(G, x, (.4 + k * .42) * s, z, (.62 - k * .16) * s, .03, .7 * s, 6, k == 2 ? '#e8f2f4' : '#2f6b4a'); };
function vaca(G, x, z, r) { const c = r < .5 ? '#f4f1ea' : '#7a4a2e'; G.cbox(x, .28, z, .72, .36, .34, c); G.cbox(x + .1, .4, z, .3, .26, .36, '#2a2420'); G.cbox(x + .46, .46, z, .24, .24, .24, c); for (const a of [-.26, .26]) for (const b of [-.11, .11]) G.cbox(x + a, 0, z + b, .09, .3, .09, c); }
function molino(G, x, z) { for (const [a, b] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) viga(G, [x + a, 0, z + b], [x, 3.4, z], .06, '#8d95a3'); for (let k = 0; k < 10; k++) { const a = k * .628; viga(G, [x, 3.5, z + .15], [x + Math.cos(a) * .75, 3.5 + Math.sin(a) * .75, z + .15], .1, '#dfe6ec'); } G.box(x - .5, 3.42, z - .9, x + .5, 3.6, z - .8, '#d62828'); }
function silo(G, x, z) { prisma(G, x, 0, z, .8, .8, 2.6, 12, '#cfd6dc'); prisma(G, x, 2.6, z, .85, .05, .5, 12, '#aab4be'); }
function makeChunkN(cx, cz) {
  const G = new Geo(), Rd = new Geo(), L = new Geo(), full = [0, 0, 1, 1], rd = (x0, z0, x1, z1, y) => Rd.top(x0, z0, x1, z1, y, [x0 / 6 % 100, 1 - z1 / 6 % 100, x1 / 6 % 100 || 100, 1 - z0 / 6 % 100]);
  for (let j = cz * 4; j < cz * 4 + 4; j++) for (let i = cx * 4; i < cx * 4 + 4; i++) {
    const X = 6 * i, Z = 6 * j, n = manz5(i, j);
    if (n) {
      const x = i - n.ci, y = j - n.cj, t = edif5(n, i, j), U = [i % 100, 1 - j % 100]; Rd.top(X, Z, X + 6, Z + 6, 0, [0, 0, 1, 1]);
      if (x == -1 || y == -1) { for (let b = Z; b < Z + 6; b++) for (let a = X; a < X + 6; a++) if (via5(a, b)) { if (a % 6 > 2 && b % 6 > 2) G.top(a, b, a + 1, b + 1, .02, TILE.pared, '#8a8178'); if (md(b - 147, 240) == 1) riel(G, a, b, 1); if (md(a - 87, 240) == 1) riel(G, a, b, 0); } if (x == 2) { G.box(X + 1, .02, Z + 2.5, X + 6, .3, Z + 2.95, '#cfc6b4'); G.box(X + 1, 1.7, Z + 1.7, X + 6, 1.78, Z + 3, '#1f4fbf'); for (const q of [1.3, 5.7]) G.cbox(X + q, 0, Z + 2, .08, 1.7, .08, '#444'); } continue; }
      Rd.top(X + 2.4, Z + 2.4, X + 6, Z + 6, .04, [.4, 0, 1, .6]); { const c = '#8f887d', a = X + 2.4, b = Z + 2.4; G.wall(1, b, a, a + 3.6, 0, .04, undefined, c); G.wall(3, a, b, b + 3.6, 0, .04, undefined, c); }
      if ((i + j) % 2 == 0) { const lx = X + 2.62, lz = Z + 2.62; G.cbox(lx, .04, lz, .05, 1.75, .05, '#2d3a36'); G.cbox(lx - .16, 1.76, lz, .36, .04, .04, '#2d3a36'); G.cbox(lx - .3, 1.62, lz, .14, .14, .14, '#fff', TILE.ventanaLuz); L.top(lx - 1.8, lz - 1.5, lx + 1.2, lz + 1.5, .06, full); }
      if (t == 5) { G.top(X + 3, Z + 3, X + 6, Z + 6, .05, TILE.pared, pasto('#69a850')); for (let b = 3; b < 6; b++) for (let a = 3; a < 6; a++) if (cell(X + a, Z + b) == 5) tree(G, X + a + .5, Z + b + .5, 5); } else building(G, i, j, t, SIG5[t]); continue;
    }
    for (let b = Z; b < Z + 6; b++) for (let a = X; a < X + 6; a++) {
      const t = t5(a, b), v = cel5(a, b), r = r5(a, b, 30); if (!t) { const e = (x, y) => t5(x, y) || t5(x - 1, y) || t5(x, y - 1) || t5(x - 1, y - 1) ? -.01 : -.5, h = [e(a, b), e(a + 1, b), e(a + 1, b + 1), e(a, b + 1)]; if (h.some(q => q > -.5)) G.quad([a, h[3], b + 1], [a + 1, h[2], b + 1], [a + 1, h[1], b], [a, h[0], b], [0, 1, 0], undefined, '#d8c48c'); continue; }
      if (t == 3 || t == 4) { celdaVia(G, a, b); continue; } const c = [0, '#ecd9a0', pasto('#6aa84f'), 0, 0, 0, ['#d9c04f', '#8fbf4a', '#c9a24a', '#6fae58'][r5(a / 12 | 0, b / 12 | 0, 6) * 4 | 0], '#d8b27a', '#e9f1f5', '#4d9448', '#a89f92'][t]; G.top(a, b, a + 1, b + 1, 0, TILE.pared, jit(c, r * r));
      if (enCas(a, b)) { casG(G, a, b, t, v); if (v != 5) continue; }
      if (t == 6 && b % 2) for (let k = 0; k < 3; k++) G.cbox(a + .2 + k * .3, 0, b + .5, .08, .22 + r * .2, .08, r < .5 ? '#e8c93a' : '#5f9a3a'); if (t == 2 && r > .8) G.quad([a + r5(a, b, 31), 0, b + .4], [a + r5(a, b, 31) + .07, 0, b + .4], [a + r5(a, b, 31) + .05, .14, b + .4], [a + r5(a, b, 31) + .02, .14, b + .4], [0, 1, 0], undefined, r > .95 ? '#ffe36b' : pasto('#86c364'));
      if (v == 5) t == 8 ? pino(G, a + .5, b + .5, .9 + r * .6) : t == 7 ? (prisma(G, a + .5, 0, b + .5, .16, .14, 1.3, 7, '#4f8a4a'), G.cbox(a + .8, .5, b + .5, .4, .14, .14, '#4f8a4a'), G.cbox(a + .95, .5, b + .5, .14, .5, .14, '#4f8a4a')) : t == 9 && r < .4 ? palm(G, a + .5, b + .5) : tree(G, a + .5, b + .5, 3);
      if (v == 80 && a % 3 == 1 && b % 3 == 1) { const h = roca5(a, b); G.mesh(ico, a + .5, h * .25, b + .5, 1.75, h * .85, 1.75, t == 8 ? '#dfe8ee' : t == 7 ? '#b98a5e' : '#9a9da3'); if (h > 3 && t != 7) G.mesh(ico, a + .5, h * .8, b + .5, .9, h * .34, .9, '#f6fafc'); }
      if ((t == 2 || t == 6) && !v) { const q = r5(a, b, 33); if (q < .003) vaca(G, a + .5, b + .5, r); else if (q > .9994) molino(G, a + .5, b + .5); else if (q > .999) silo(G, a + .5, b + .5); }
    }
  }
  const out = new THREE.Group(); for (const [q, m, sh] of [[G, matCity, 1], [Rd, matRoad, 0], [L, matGlow, 0]]) if (q.i.length) { const o = q.build(m); o.castShadow = !!sh; if (m == matGlow) { o.receiveShadow = false; o.renderOrder = 3; } out.add(o); } scene.add(out); return out;
}
/* Minimapa local: una imagen de 96 × 96 celdas que se rehace al alejarse */
const mini5 = { c: mk(96, 96), x: -999, y: -999 };
function miniLocal(X, Y) { if (X < 430 && Y < 430) return null; if (Math.max(Math.abs(X - mini5.x), Math.abs(Y - mini5.y)) > 10) { const x0 = Math.round(X) - 48, y0 = Math.round(Y) - 48, q = mini5.c.getContext('2d'); mini5.x = x0 + 48; mini5.y = y0 + 48; q.clearRect(0, 0, 96, 96); for (let b = 0; b < 96; b++) for (let a = 0; a < 96; a++) { const A = x0 + a, B = y0 + b; if (!enP(A, B) || A < 0 || B < 0) continue; const t = t5(A, B), v = cel5(A, B); q.fillStyle = v == 80 ? '#9a9da3' : v >= 90 ? '#6f6a62' : v == 5 ? '#4d8f42' : t == 5 && v ? v == 10 ? '#9aa5b1' : v > 50 || v < 30 && v > 6 && v != 11 ? '#e0402f' : '#c98f7a' : COL5[t]; q.fillRect(a, b, 1, 1); } } return mini5; }
